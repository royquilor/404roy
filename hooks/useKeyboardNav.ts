/**
 * useKeyboardNav hook
 * 
 * Handles keyboard navigation for the canvas:
 * - Tab: Navigate through items in DOM order
 * - Arrow keys: Navigate spatially between items
 * - Enter/Space: Focus item (center and scale)
 * - Escape: Dismiss focused item
 * - Arrow keys (when no item focused): Pan canvas
 * 
 * Also handles spatial navigation between items.
 */

import { useEffect, useRef, useCallback } from "react";
import type { CanvasItem, ItemPosition } from "@/types";

interface UseKeyboardNavOptions {
  items: CanvasItem[];
  itemPositions: Map<string, ItemPosition>;
  focusedItemId: string | null;
  onFocusItem: (itemId: string) => void;
  onUnfocusItem: () => void;
  onPanCanvas: (deltaX: number, deltaY: number) => void;
}

export function useKeyboardNav({
  items,
  itemPositions,
  focusedItemId,
  onFocusItem,
  onUnfocusItem,
  onPanCanvas,
}: UseKeyboardNavOptions) {
  const itemsRef = useRef(items);
  const positionsRef = useRef(itemPositions);
  
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);
  
  useEffect(() => {
    positionsRef.current = itemPositions;
  }, [itemPositions]);
  
  /**
   * Find nearest item in a direction
   */
  const findNearestItem = useCallback(
    (
      currentItemId: string,
      direction: "up" | "down" | "left" | "right"
    ): string | null => {
      const currentPos = positionsRef.current.get(currentItemId);
      if (!currentPos) return null;
      
      let nearestId: string | null = null;
      let nearestDistance = Infinity;
      
      positionsRef.current.forEach((pos, itemId) => {
        if (itemId === currentItemId) return;
        
        const dx = pos.x - currentPos.x;
        const dy = pos.y - currentPos.y;
        
        let isInDirection = false;
        let distance = 0;
        
        switch (direction) {
          case "up":
            isInDirection = dy < 0;
            distance = Math.abs(dy);
            break;
          case "down":
            isInDirection = dy > 0;
            distance = Math.abs(dy);
            break;
          case "left":
            isInDirection = dx < 0;
            distance = Math.abs(dx);
            break;
          case "right":
            isInDirection = dx > 0;
            distance = Math.abs(dx);
            break;
        }
        
        if (isInDirection && distance < nearestDistance) {
          nearestDistance = distance;
          nearestId = itemId;
        }
      });
      
      return nearestId;
    },
    []
  );
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If an item is focused, handle focus-specific keys
      if (focusedItemId) {
        switch (e.key) {
          case "Escape":
            e.preventDefault();
            onUnfocusItem();
            return;
          // Arrow keys could navigate between focused items in future
        }
        return;
      }
      
      // Handle canvas panning when no item is focused
      if (!focusedItemId) {
        const panSpeed = 50;
        switch (e.key) {
          case "ArrowUp":
            e.preventDefault();
            onPanCanvas(0, panSpeed);
            return;
          case "ArrowDown":
            e.preventDefault();
            onPanCanvas(0, -panSpeed);
            return;
          case "ArrowLeft":
            e.preventDefault();
            onPanCanvas(panSpeed, 0);
            return;
          case "ArrowRight":
            e.preventDefault();
            onPanCanvas(-panSpeed, 0);
            return;
        }
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusedItemId, onUnfocusItem, onPanCanvas]);
  
  return {
    findNearestItem,
  };
}

