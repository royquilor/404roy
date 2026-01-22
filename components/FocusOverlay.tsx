"use client";

/**
 * FocusOverlay component
 * 
 * Overlay that appears when an item is focused (centered and scaled).
 * This is NOT a modal - the item animates to center with a dimmed background.
 * 
 * Features:
 * - Item animates to center and scales up
 * - Background dims with backdrop blur
 * - Other items become inert
 * - Focus trap active
 * - Escape to dismiss
 * - Click outside to dismiss
 */

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CanvasItem } from "@/types";
import { getItemAccessibleName } from "@/lib/items";

interface FocusOverlayProps {
  item: CanvasItem | null;
  itemPosition: { x: number; y: number }; // Item's visual position including canvas pan
  isVisible: boolean;
  onDismiss: () => void;
  viewportCenter: { x: number; y: number }; // Fallback viewport center from parent
}

export function FocusOverlay({
  item,
  itemPosition,
  isVisible,
  onDismiss,
  viewportCenter,
}: FocusOverlayProps) {
  const shouldReduceMotion = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Track viewport center for responsive centering (accounting for safe areas)
  // Per agents.md: MUST respect safe areas
  const [calculatedCenter, setCalculatedCenter] = useState({ x: 0, y: 0 });
  const [viewportWidth, setViewportWidth] = useState(0);
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const updateCenter = () => {
      // Get viewport dimensions accounting for safe areas (mobile notches, etc.)
      // Using window.innerWidth/innerHeight which accounts for browser chrome
      // For safe areas, we could use CSS env(safe-area-inset-*) but that requires CSS
      // For JS calculations, innerWidth/innerHeight is the best we can do
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Calculate true center of viewport
      const centerX = width / 2;
      const centerY = height / 2;
      
      setCalculatedCenter({ x: centerX, y: centerY });
      setViewportWidth(width);
    };
    
    // Initialize immediately
    updateCenter();
    window.addEventListener("resize", updateCenter);
    return () => window.removeEventListener("resize", updateCenter);
  }, []);
  
  // Use calculated center if available, otherwise fall back to prop
  const effectiveCenter = calculatedCenter.x > 0 && calculatedCenter.y > 0 
    ? calculatedCenter 
    : viewportCenter;
  
  // Calculate display dimensions early for debug logging
  const accessibleName = item ? getItemAccessibleName(item) : "";
  const aspectRatio = item ? item.width / item.height : 1;
  const effectiveWidth = viewportWidth > 0 ? viewportWidth : (typeof window !== "undefined" ? window.innerWidth : 800);
  const maxWidth = item ? Math.min(800, effectiveWidth * 0.8) : 800;
  const displayWidth = item ? Math.min(maxWidth, item.width) : 0;
  const displayHeight = displayWidth / aspectRatio;
  
  // Debug logging when item becomes visible
  useEffect(() => {
    if (isVisible && item) {
      const offsetX = itemPosition.x - effectiveCenter.x;
      const offsetY = itemPosition.y - effectiveCenter.y;
      
      console.group('[FocusOverlay] Centering calculation');
      console.log('Item ID:', item.id);
      console.log('Item Position:', itemPosition);
      console.log('Calculated Center:', calculatedCenter);
      console.log('Viewport Center (prop):', viewportCenter);
      console.log('Effective Center (used):', effectiveCenter);
      console.log('Viewport Width:', viewportWidth);
      console.log('Window Dimensions:', {
        width: typeof window !== "undefined" ? window.innerWidth : 0,
        height: typeof window !== "undefined" ? window.innerHeight : 0,
      });
      console.log('Animation Offset:', { x: offsetX, y: offsetY });
      console.log('Display Size:', { width: displayWidth, height: displayHeight });
      console.groupEnd();
      
      // Also log the actual DOM element position after render
      requestAnimationFrame(() => {
        if (contentRef.current) {
          const rect = contentRef.current.getBoundingClientRect();
          const viewportCenterX = window.innerWidth / 2;
          const viewportCenterY = window.innerHeight / 2;
          const actualCenterX = rect.left + rect.width / 2;
          const actualCenterY = rect.top + rect.height / 2;
          const centerOffsetX = actualCenterX - viewportCenterX;
          const centerOffsetY = actualCenterY - viewportCenterY;
          
          console.group('[FocusOverlay] Actual DOM position after render');
          console.log('Element Rect:', {
            left: rect.left.toFixed(2),
            top: rect.top.toFixed(2),
            width: rect.width.toFixed(2),
            height: rect.height.toFixed(2),
          });
          console.log('Element Center:', { x: actualCenterX.toFixed(2), y: actualCenterY.toFixed(2) });
          console.log('Viewport Center:', { x: viewportCenterX.toFixed(2), y: viewportCenterY.toFixed(2) });
          console.log('Center Offset:', { x: centerOffsetX.toFixed(2), y: centerOffsetY.toFixed(2) });
          console.log('Is Centered:', Math.abs(centerOffsetX) < 5 && Math.abs(centerOffsetY) < 5);
          console.log('Computed Style:', window.getComputedStyle(contentRef.current).transform);
          console.groupEnd();
        }
      });
    }
  }, [isVisible, item, itemPosition, effectiveCenter, calculatedCenter, viewportCenter, viewportWidth, displayWidth, displayHeight]);
  
  // Focus trap - keep focus within overlay
  useEffect(() => {
    if (!isVisible || !overlayRef.current) return;
    
    const overlay = overlayRef.current;
    const focusableElements = overlay.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
    
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };
    
    overlay.addEventListener("keydown", handleTab);
    firstElement?.focus();
    
    return () => {
      overlay.removeEventListener("keydown", handleTab);
    };
  }, [isVisible]);
  
  // Handle Escape key
  useEffect(() => {
    if (!isVisible) return;
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onDismiss();
      }
    };
    
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isVisible, onDismiss]);
  
  // Make other items inert (handled by parent, but we can announce)
  useEffect(() => {
    if (isVisible && item) {
      // Announce focus to screen readers
      const announcement = document.createElement("div");
      announcement.setAttribute("role", "status");
      announcement.setAttribute("aria-live", "polite");
      announcement.setAttribute("aria-atomic", "true");
      announcement.className = "sr-only";
      announcement.textContent = `${getItemAccessibleName(item)}. Focused. Press Escape to dismiss.`;
      document.body.appendChild(announcement);
      
      setTimeout(() => {
        document.body.removeChild(announcement);
      }, 1000);
    }
  }, [isVisible, item]);
  
  if (!item) return null;
  
  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
            className="fixed inset-0 z-[101] bg-black/60" // Higher than hero card's z-[100]
            onClick={onDismiss}
            role="dialog"
            aria-modal="true"
            aria-labelledby="focused-item-label"
            aria-label="Click outside to dismiss"
          />
          
          {/* Focused item content */}
          <motion.div
            ref={contentRef}
            initial={{
              opacity: shouldReduceMotion ? 0 : 1,
              scale: shouldReduceMotion ? 1 : 0.8,
              // left: 50%, top: 50% positions top-left corner at viewport center
              // To center the element, we need translate(-displayWidth/2, -displayHeight/2)
              // Initial: offset from item's center to viewport center, accounting for element centering
              // x = (itemPosition.x - center.x) - (displayWidth / 2)
              x: shouldReduceMotion 
                ? -displayWidth / 2 
                : (itemPosition.x - effectiveCenter.x) - (displayWidth / 2),
              y: shouldReduceMotion 
                ? -displayHeight / 2 
                : (itemPosition.y - effectiveCenter.y) - (displayHeight / 2),
            }}
            animate={{
              opacity: 1,
              scale: shouldReduceMotion ? 1 : 1.15,
              // Center the element: translate back by half its size
              x: -displayWidth / 2,
              y: -displayHeight / 2,
            }}
            exit={{
              opacity: shouldReduceMotion ? 0 : 1,
              scale: shouldReduceMotion ? 1 : 0.8,
              // Exit back to item's original position (same as initial)
              x: shouldReduceMotion 
                ? -displayWidth / 2 
                : (itemPosition.x - effectiveCenter.x) - (displayWidth / 2),
              y: shouldReduceMotion 
                ? -displayHeight / 2 
                : (itemPosition.y - effectiveCenter.y) - (displayHeight / 2),
            }}
            transition={{
              type: shouldReduceMotion ? "tween" : "spring",
              damping: 25,
              stiffness: 300,
              duration: shouldReduceMotion ? 0.1 : undefined,
            }}
            className="fixed z-[101] pointer-events-none" // Higher than hero card's z-[100]
            style={{
              // Position at viewport center using CSS
              // Motion's x/y will handle the transform offset for animation
              left: "50%",
              top: "50%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative bg-background rounded-lg shadow-2xl pointer-events-auto group"
              style={{
                width: displayWidth,
                height: displayHeight,
              }}
            >
              <Image
                src={item.imageUrl}
                alt={item.description}
                width={item.width}
                height={item.height}
                sizes={`${displayWidth}px`}
                className="w-full h-full object-cover rounded-lg"
                draggable={false}
                priority
              />
              
              {/* View button - only shown for UI items with URLs on hover */}
              {item.url && (
                <motion.a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 bg-background/90 hover:bg-background text-foreground rounded-full font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  aria-label={`View ${item.description} website`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  view
                </motion.a>
              )}
              
              {/* Close button */}
              <motion.button
                onClick={onDismiss}
                className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-background/80 hover:bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label="Dismiss focus"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  className="size-5 text-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>
              
              {/* Hidden label for screen readers */}
              <span id="focused-item-label" className="sr-only">
                {accessibleName}
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

