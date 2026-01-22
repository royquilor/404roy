/**
 * useFocusItem hook
 * 
 * Manages focus state for items (when an item is centered and scaled).
 * Handles URL synchronization with ?focus=[item-id] param.
 * 
 * Features:
 * - URL param sync for deep linking
 * - Browser back/forward support
 * - Focus trap management
 */

import { useState, useEffect, useCallback } from "react";
import type { FocusState } from "@/types";

export function useFocusItem() {
  const [focusState, setFocusState] = useState<FocusState>({
    itemId: null,
    isFocused: false,
  });
  
  // Initialize from URL on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const params = new URLSearchParams(window.location.search);
    const focusId = params.get("focus");
    
    if (focusId) {
      setFocusState({
        itemId: focusId,
        isFocused: true,
      });
    }
  }, []);
  
  // Handle browser back/forward
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const focusId = params.get("focus");
      
      setFocusState({
        itemId: focusId,
        isFocused: !!focusId,
      });
    };
    
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);
  
  const focusItem = useCallback((itemId: string) => {
    setFocusState({
      itemId,
      isFocused: true,
    });
    
    // Update URL
    const params = new URLSearchParams(window.location.search);
    params.set("focus", itemId);
    window.history.pushState({}, "", `?${params.toString()}`);
  }, []);
  
  const unfocusItem = useCallback(() => {
    setFocusState({
      itemId: null,
      isFocused: false,
    });
    
    // Remove from URL
    const params = new URLSearchParams(window.location.search);
    params.delete("focus");
    const newUrl = params.toString()
      ? `?${params.toString()}`
      : window.location.pathname;
    window.history.pushState({}, "", newUrl);
  }, []);
  
  return {
    focusState,
    focusItem,
    unfocusItem,
  };
}

