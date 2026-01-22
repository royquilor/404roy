/**
 * useCanvasDrag hook
 * 
 * Handles canvas panning (dragging the background to move the view).
 * Supports mouse drag, keyboard navigation, and touch.
 * 
 * Persists pan position to sessionStorage.
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { useMotionValue, useSpring, animate } from "motion/react";
import type { CanvasPan } from "@/types";

const STORAGE_KEY = "404roy-canvas-pan";

/**
 * Get initial pan from sessionStorage or default to (0, 0)
 */
function getInitialPan(): CanvasPan {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { x: parsed.x || 0, y: parsed.y || 0 };
    }
  } catch (e) {
    // Ignore parse errors
  }
  
  return { x: 0, y: 0 };
}

/**
 * Save pan position to sessionStorage
 */
function savePan(pan: CanvasPan): void {
  if (typeof window === "undefined") return;
  
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pan));
  } catch (e) {
    // Ignore storage errors
  }
}

export function useCanvasDrag() {
  // Always start with (0, 0) to ensure server/client hydration match
  // We'll restore from sessionStorage after hydration
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Spring animations for smooth panning
  const springConfig = { stiffness: 300, damping: 30 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  
  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);
  
  // Restore pan position from sessionStorage after hydration
  useEffect(() => {
    // Only restore after client-side hydration
    if (typeof window === "undefined") return;
    
    const storedPan = getInitialPan();
    if (storedPan.x !== 0 || storedPan.y !== 0) {
      // Restore stored position after a brief delay to ensure hydration is complete
      requestAnimationFrame(() => {
        x.set(storedPan.x);
        y.set(storedPan.y);
        setHasHydrated(true);
      });
    } else {
      setHasHydrated(true);
    }
  }, [x, y]);
  
  // Save to sessionStorage on change (debounced)
  // Note: setTimeout returns number in browser, NodeJS.Timeout in Node
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  useEffect(() => {
    // Only save after hydration to avoid saving during initial restore
    if (!hasHydrated) return;
    
    const unsubscribeX = x.on("change", (latestX) => {
      const latestY = y.get();
      savePan({ x: latestX, y: latestY });
    });
    
    const unsubscribeY = y.on("change", (latestY) => {
      const latestX = x.get();
      savePan({ x: latestX, y: latestY });
    });
    
    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [x, y, hasHydrated]);
  
  const startDrag = useCallback(() => {
    isDraggingRef.current = true;
    setIsDragging(true);
  }, []);
  
  const endDrag = useCallback(() => {
    isDraggingRef.current = false;
    setIsDragging(false);
  }, []);
  
  const updatePan = useCallback((deltaX: number, deltaY: number) => {
    const currentX = x.get();
    const currentY = y.get();
    x.set(currentX + deltaX);
    y.set(currentY + deltaY);
  }, [x, y]);
  
  const panBy = useCallback((deltaX: number, deltaY: number) => {
    animate(x, x.get() + deltaX, { type: "spring", ...springConfig });
    animate(y, y.get() + deltaY, { type: "spring", ...springConfig });
  }, [x, y]);
  
  return {
    x: isDragging ? x : springX,
    y: isDragging ? y : springY,
    isDragging,
    startDrag,
    endDrag,
    updatePan,
    panBy,
  };
}

