"use client";

/**
 * CanvasItem component
 * 
 * Individual draggable item on the canvas.
 * 
 * Features:
 * - Draggable with free placement
 * - Keyboard accessible (Tab, Enter/Space)
 * - Focus visible styles
 * - Position persistence
 * - Z-index elevation on drag/hover
 */

import { motion, useReducedMotion, useMotionValue } from "motion/react";
import Image from "next/image";
import { useItemDrag } from "@/hooks/useItemDrag";
import type { CanvasItem as CanvasItemType, ItemPosition } from "@/types";
import { getItemAccessibleName } from "@/lib/items";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface CanvasItemProps {
  item: CanvasItemType;
  initialPosition: ItemPosition;
  isFocused: boolean;
  onFocus: (itemId: string) => void;
  onUnfocus: () => void;
  canvasPan?: { x: number; y: number };
}

export function CanvasItem({
  item,
  initialPosition,
  isFocused,
  onFocus,
  onUnfocus,
  canvasPan = { x: 0, y: 0 },
}: CanvasItemProps) {
  const shouldReduceMotion = useReducedMotion();
  const { position, isDragging, startDrag, endDrag, updatePosition } =
    useItemDrag(item.id, initialPosition);
  
  // Motion values for drag offset (relative to where drag started)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  
  // Track the base position when drag started
  const dragStartPositionRef = useRef({ x: 0, y: 0 });
  
  // Calculate visual size (ensure minimum)
  const aspectRatio = item.width / item.height;
  const minSize = item.minVisualSize;
  const visualWidth = Math.max(minSize, Math.min(200, item.width * 0.2));
  const visualHeight = visualWidth / aspectRatio;
  
  // Calculate hit target size (minimum 44px mobile, 24px desktop)
  const hitTargetSize = Math.max(44, Math.max(visualWidth, visualHeight));
  const hitTargetPadding = Math.max(0, (hitTargetSize - Math.max(visualWidth, visualHeight)) / 2);
  
  // Update position state based on drag offset
  useEffect(() => {
    if (!isDragging) return;
    
    const unsubscribeX = dragX.on("change", (latestX) => {
      const latestY = dragY.get();
      const newX = dragStartPositionRef.current.x + latestX;
      const newY = dragStartPositionRef.current.y + latestY;
      updatePosition(newX, newY);
    });
    
    const unsubscribeY = dragY.on("change", (latestY) => {
      const latestX = dragX.get();
      const newX = dragStartPositionRef.current.x + latestX;
      const newY = dragStartPositionRef.current.y + latestY;
      updatePosition(newX, newY);
    });
    
    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [isDragging, dragX, dragY, updatePosition]);
  
  const handleDragStart = (e: MouseEvent | TouchEvent | PointerEvent) => {
    // Store the current position when drag starts
    dragStartPositionRef.current = { x: position.x, y: position.y };
    // Reset drag offset to 0 (drag starts from current position)
    dragX.set(0);
    dragY.set(0);
    startDrag();
    e.stopPropagation();
  };
  
  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent) => {
    // Get final drag offset
    const finalX = dragX.get();
    const finalY = dragY.get();
    // Update to final position - item stays where it was dragged
    // Position is persisted to sessionStorage automatically via useItemDrag
    updatePosition(
      dragStartPositionRef.current.x + finalX,
      dragStartPositionRef.current.y + finalY
    );
    // Reset drag offset (position is now in the base left/top, so transform is 0)
    dragX.set(0);
    dragY.set(0);
    endDrag();
    e.stopPropagation();
  };
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Only focus if we didn't just finish dragging
    setTimeout(() => {
      if (!isDragging) {
        onFocus(item.id);
      }
    }, 0);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onFocus(item.id);
    }
  };
  
  const accessibleName = getItemAccessibleName(item);
  
  return (
    <motion.button
      drag
      dragMomentum={false}
      dragPropagation={false}
      dragElastic={0}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0} // Required for Motion drag functionality and explicit focus control
      aria-label={accessibleName}
      aria-pressed={isFocused}
      className={cn(
        "absolute cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isFocused ? "z-[101]" : "z-10" // Higher than hero card's z-[100] when focused
      )}
      data-item-id={item.id}
      style={{
        // Base position: left/top set once (not animated) for absolute positioning
        // Drag offset: animated via Motion's x/y transforms (compositor-friendly)
        left: position.x,
        top: position.y,
        padding: hitTargetPadding,
        x: dragX,
        y: dragY,
        rotate: shouldReduceMotion ? 0 : position.rotation,
        transformOrigin: "center center",
      }}
      whileHover={{
        scale: shouldReduceMotion ? 1 : 1.05,
        zIndex: isFocused ? 101 : 40, // Higher than hero card's z-[100] when focused
      }}
      whileTap={{
        scale: shouldReduceMotion ? 1 : 0.95,
      }}
      transition={{
        type: shouldReduceMotion ? "tween" : "spring",
        damping: 25,
        stiffness: 300,
        duration: shouldReduceMotion ? 0.1 : undefined,
      }}
    >
      <div
        className="relative"
        style={{
          width: visualWidth,
          height: visualHeight,
          minWidth: minSize,
          minHeight: minSize,
        }}
      >
        <Image
          src={item.imageUrl}
          alt={item.description}
          width={item.width}
          height={item.height}
          sizes={`${visualWidth}px`}
          className="w-full h-full object-cover rounded-sm shadow-md"
          draggable={false}
          priority={item.isAnchor}
          loading={item.isAnchor ? undefined : "lazy"}
        />
      </div>
    </motion.button>
  );
}

