/**
 * useItemDrag hook
 * 
 * Handles individual item dragging on the canvas.
 * Items can be dragged freely and positions are persisted
 * to sessionStorage.
 * 
 * Features:
 * - Free placement
 * - Position persistence
 * - Z-index elevation on drag
 */

import { useState, useCallback, useRef, useEffect } from "react";
import type { ItemPosition } from "@/types";

const STORAGE_KEY_PREFIX = "404roy-item-position-";

/**
 * Get initial position from sessionStorage or use provided default
 */
function getInitialPosition(
  itemId: string,
  defaultPosition: ItemPosition
): ItemPosition {
  if (typeof window === "undefined") return defaultPosition;
  
  try {
    const stored = sessionStorage.getItem(`${STORAGE_KEY_PREFIX}${itemId}`);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        x: parsed.x ?? defaultPosition.x,
        y: parsed.y ?? defaultPosition.y,
        rotation: parsed.rotation ?? defaultPosition.rotation,
        zIndex: parsed.zIndex ?? defaultPosition.zIndex,
      };
    }
  } catch (e) {
    // Ignore parse errors
  }
  
  return defaultPosition;
}

/**
 * Save item position to sessionStorage
 */
function saveItemPosition(itemId: string, position: ItemPosition): void {
  if (typeof window === "undefined") return;
  
  try {
    sessionStorage.setItem(
      `${STORAGE_KEY_PREFIX}${itemId}`,
      JSON.stringify(position)
    );
  } catch (e) {
    // Ignore storage errors
  }
}

export function useItemDrag(
  itemId: string,
  initialPosition: ItemPosition
) {
  // Always start with initialPosition to ensure server/client hydration match
  // We'll restore from sessionStorage after hydration
  const [position, setPosition] = useState<ItemPosition>(initialPosition);
  const [hasHydrated, setHasHydrated] = useState(false);
  
  const [isDragging, setIsDragging] = useState(false);
  // Note: setTimeout returns number in browser, NodeJS.Timeout in Node
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  // Restore position from sessionStorage after hydration
  useEffect(() => {
    // Only restore after client-side hydration
    if (typeof window === "undefined") return;
    
    const storedPosition = getInitialPosition(itemId, initialPosition);
    // Only update if stored position differs from initial
    if (
      storedPosition.x !== initialPosition.x ||
      storedPosition.y !== initialPosition.y ||
      storedPosition.rotation !== initialPosition.rotation
    ) {
      // Restore stored position after a brief delay to ensure hydration is complete
      requestAnimationFrame(() => {
        setPosition(storedPosition);
        setHasHydrated(true);
      });
    } else {
      setHasHydrated(true);
    }
  }, [itemId, initialPosition]);
  
  // Save position to sessionStorage (debounced)
  useEffect(() => {
    // Only save after hydration to avoid saving during initial restore
    if (!hasHydrated) return;
    
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    saveTimeoutRef.current = setTimeout(() => {
      saveItemPosition(itemId, position);
    }, 100);
    
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [itemId, position, hasHydrated]);
  
  const startDrag = useCallback(() => {
    setIsDragging(true);
    // Elevate z-index during drag
    setPosition((prev) => ({
      ...prev,
      zIndex: 1000, // High z-index during drag
    }));
    
    // Prevent text selection during drag
    document.body.style.userSelect = "none";
  }, []);
  
  const endDrag = useCallback(() => {
    setIsDragging(false);
    // Restore original z-index (or keep elevated if needed)
    setPosition((prev) => ({
      ...prev,
      zIndex: prev.zIndex === 1000 ? initialPosition.zIndex : prev.zIndex,
    }));
    
    // Restore text selection
    document.body.style.userSelect = "";
  }, [initialPosition.zIndex]);
  
  const updatePosition = useCallback((x: number, y: number) => {
    setPosition((prev) => ({
      ...prev,
      x,
      y,
    }));
  }, []);
  
  return {
    position,
    isDragging,
    startDrag,
    endDrag,
    updatePosition,
  };
}

