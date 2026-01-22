"use client";

/**
 * Canvas component - Main canvas for 404roy
 * 
 * Implements the structured chaos canvas system:
 * - 4 spatial groups (UI Design, Brand/Posters, Interior Design, Fonts/Type)
 * - Items placed in loose spatial groups with randomness
 * - Draggable canvas (pan background)
 * - Draggable items (individual items)
 * - Focus state (item animates to center)
 * - Full keyboard navigation
 * - Screen reader support
 * - Position persistence (sessionStorage)
 * 
 * This is the core component that brings everything together.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { GROUPS, getGroupCenterPixels } from "@/lib/groups";
import { CANVAS_ITEMS, getItemsByGroup } from "@/lib/items";
import {
  calculateGroupPositions,
  adjustForSpacing,
  getRandomSeed,
} from "@/lib/placement";
import { useCanvasDrag } from "@/hooks/useCanvasDrag";
import { useFocusItem } from "@/hooks/useFocusItem";
import { useKeyboardNav } from "@/hooks/useKeyboardNav";
import { CanvasItem } from "./CanvasItem";
import { FocusOverlay } from "./FocusOverlay";
import { VisuallyHidden } from "./VisuallyHidden";
import { CanvasHeader } from "./CanvasHeader";
import type { ItemPosition } from "@/types";

export function Canvas() {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const [itemPositions, setItemPositions] = useState<Map<string, ItemPosition>>(
    new Map()
  );
  const hasClearedPositionsRef = useRef(false);
  
  // Canvas panning
  const { x: panX, y: panY, isDragging: isCanvasDragging, startDrag, endDrag, updatePan, panBy } =
    useCanvasDrag();
  
  // Track current canvas pan for calculating item visual positions
  const [currentPan, setCurrentPan] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const unsubscribeX = panX.on("change", (latest) => {
      setCurrentPan((prev) => ({ ...prev, x: latest }));
    });
    const unsubscribeY = panY.on("change", (latest) => {
      setCurrentPan((prev) => ({ ...prev, y: latest }));
    });
    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [panX, panY]);
  
  // Focus state
  const { focusState, focusItem, unfocusItem } = useFocusItem();
  
  // Keyboard navigation
  useKeyboardNav({
    items: CANVAS_ITEMS,
    itemPositions,
    focusedItemId: focusState.itemId,
    onFocusItem: focusItem,
    onUnfocusItem: unfocusItem,
    onPanCanvas: panBy,
  });
  
  // Calculate viewport size
  useEffect(() => {
    const updateViewport = () => {
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);
  
  // Calculate initial positions for all items
  useEffect(() => {
    if (viewportSize.width === 0 || viewportSize.height === 0) return;
    
    // Clear saved item positions only on initial load to ensure fresh randomization
    // This allows items to get new random positions on each refresh
    // User-dragged positions will be saved and persist during the session
    if (!hasClearedPositionsRef.current && typeof window !== "undefined") {
      try {
        const keysToRemove: string[] = [];
        for (let i = 0; i < sessionStorage.length; i++) {
          const key = sessionStorage.key(i);
          if (key && key.startsWith("404roy-item-position-")) {
            keysToRemove.push(key);
          }
        }
        keysToRemove.forEach((key) => {
          sessionStorage.removeItem(key);
        });
        hasClearedPositionsRef.current = true;
      } catch (e) {
        // Ignore storage errors
      }
    }
    
    // Generate a new random seed on each page load/refresh
    // This ensures positions are randomized on each refresh
    const randomSeed = getRandomSeed();
    
    const allPositions = new Map<string, ItemPosition>();
    
    // Calculate positions for each group
    GROUPS.forEach((group) => {
      const groupItems = getItemsByGroup(group.id);
      const groupCenterPixels = getGroupCenterPixels(
        group,
        viewportSize.width,
        viewportSize.height
      );
      
      const groupPositions = calculateGroupPositions(
        groupItems,
        group,
        groupCenterPixels,
        randomSeed, // Random seed (new on each page load/refresh)
        viewportSize.width,
        viewportSize.height
      );
      
      // Merge into all positions
      groupPositions.forEach((pos, id) => {
        allPositions.set(id, pos);
      });
    });
    
    // Adjust for minimum spacing
    const adjustedPositions = adjustForSpacing(allPositions, 80);
    setItemPositions(adjustedPositions);
  }, [viewportSize]);
  
  // Handle canvas drag (panning)
  const handleCanvasDragStart = () => {
    startDrag();
  };
  
  const handleCanvasDragEnd = () => {
    endDrag();
  };
  
  const handleCanvasDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { delta: { x: number; y: number } }
  ) => {
    // Only pan if not dragging an item
    // Items will stop propagation, so if we get here, it's canvas drag
    updatePan(info.delta.x, info.delta.y);
  };
  
  // Get focused item and its position
  const focusedItem = useMemo(() => {
    if (!focusState.itemId) return null;
    return CANVAS_ITEMS.find((item) => item.id === focusState.itemId) || null;
  }, [focusState.itemId]);
  
  const focusedItemPosition = useMemo(() => {
    if (!focusState.itemId) return { x: 0, y: 0 };
    const basePosition = itemPositions.get(focusState.itemId);
    if (!basePosition) return { x: 0, y: 0 };
    
    // Calculate actual visual position on screen by adding canvas pan offset
    // This ensures the item animates from its current visual position to center
    const visualPosition = {
      x: basePosition.x + currentPan.x,
      y: basePosition.y + currentPan.y,
    };
    
    // Debug logging
    console.log('[Canvas] Focused item position calculation:', {
      itemId: focusState.itemId,
      basePosition: { x: basePosition.x, y: basePosition.y },
      currentPan: { x: currentPan.x, y: currentPan.y },
      visualPosition,
      viewportSize: { width: viewportSize.width, height: viewportSize.height },
    });
    
    return visualPosition;
  }, [focusState.itemId, itemPositions, currentPan, viewportSize]);
  
  // Viewport center for focus animation (fallback for FocusOverlay)
  // FocusOverlay calculates its own responsive center, but we provide this as fallback
  const viewportCenter = useMemo(
    () => ({
      x: viewportSize.width > 0 ? viewportSize.width / 2 : 0,
      y: viewportSize.height > 0 ? viewportSize.height / 2 : 0,
    }),
    [viewportSize]
  );
  
  // Make other items inert when one is focused
  useEffect(() => {
    if (focusState.isFocused) {
      const items = document.querySelectorAll('[data-item-id]');
      items.forEach((item) => {
        if ((item as HTMLElement).getAttribute("data-item-id") !== focusState.itemId) {
          (item as HTMLElement).setAttribute("inert", "true");
        }
      });
    } else {
      const items = document.querySelectorAll('[data-item-id]');
      items.forEach((item) => {
        (item as HTMLElement).removeAttribute("inert");
      });
    }
  }, [focusState]);
  
  // Screen reader announcement on load
  useEffect(() => {
    const announcement = document.createElement("div");
    announcement.setAttribute("role", "status");
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("aria-atomic", "true");
    announcement.className = "sr-only";
    announcement.textContent = `Structured chaos canvas. ${CANVAS_ITEMS.length} items across 4 groups: ${GROUPS.map(g => g.name).join(", ")}. Use Tab to navigate items, Enter to focus, Escape to dismiss.`;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 2000);
  }, []);
  
  return (
    <main
      role="application"
      aria-label="404roy canvas — draggable portfolio"
      className="fixed inset-0 overflow-hidden bg-background touch-manipulation"
      style={{ touchAction: "none" }}
    >
      {/* Visually hidden group labels for structure */}
      {GROUPS.map((group) => {
        const groupItems = getItemsByGroup(group.id);
        return (
          <section
            key={group.id}
            aria-labelledby={`group-${group.id}`}
            className="sr-only"
          >
            <VisuallyHidden as="h2" id={`group-${group.id}`}>
              {group.name}
            </VisuallyHidden>
            {/* Items will be rendered below */}
          </section>
        );
      })}
      
      {/* Draggable canvas container */}
      <motion.div
        ref={canvasRef}
        drag
        dragMomentum={false}
        dragElastic={0.1}
        dragConstraints={false}
        onDragStart={handleCanvasDragStart}
        onDragEnd={handleCanvasDragEnd}
        onDrag={handleCanvasDrag}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        aria-label="Canvas pan area - drag to navigate the canvas"
        style={{
          x: panX,
          y: panY,
        }}
      >
        {/* Canvas content container */}
        <div className="relative w-full h-full">
          {/* Render items by group */}
          {GROUPS.map((group) => {
            const groupItems = getItemsByGroup(group.id);
            return (
              <div key={group.id} className="absolute inset-0">
                {groupItems.map((item) => {
                  const position = itemPositions.get(item.id);
                  if (!position) return null;
                  
                  return (
                    <CanvasItem
                      key={item.id}
                      item={item}
                      initialPosition={position}
                      isFocused={focusState.itemId === item.id}
                      onFocus={focusItem}
                      onUnfocus={unfocusItem}
                      canvasPan={{ x: 0, y: 0 }}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </motion.div>
      
      {/* Centered header/intro */}
      <CanvasHeader />
      
      {/* Focus overlay */}
      <FocusOverlay
        item={focusedItem}
        itemPosition={focusedItemPosition}
        isVisible={focusState.isFocused}
        onDismiss={unfocusItem}
        viewportCenter={viewportCenter}
      />
      
      {/* Screen reader live region for drag announcements */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        id="drag-announcements"
      />
    </main>
  );
}

