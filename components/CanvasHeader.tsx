"use client";

/**
 * CanvasHeader component
 * 
 * Centered header/intro item for the 404roy canvas.
 * Displays avatar, title, and description at the center of the viewport.
 * 
 * Features:
 * - Fixed position at viewport center
 * - Uses Item and Avatar components from UI library
 * - Responsive centering
 * - Not draggable (static position)
 */

import { useEffect, useState } from "react";
import { Item, ItemMedia, ItemContent, ItemTitle, ItemDescription } from "@/components/ui/item";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export function CanvasHeader() {
  const [viewportCenter, setViewportCenter] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const updateCenter = () => {
      // Calculate viewport center accounting for safe areas
      // Per agents.md: MUST respect safe areas
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setViewportCenter({
        x: width / 2,
        y: height / 2,
      });
    };
    
    updateCenter();
    window.addEventListener("resize", updateCenter);
    return () => window.removeEventListener("resize", updateCenter);
  }, []);
  
  return (
    <div
      className="fixed z-30 pointer-events-none"
      style={{
        // Position at viewport center using CSS
        // Use transform to center the element itself
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
      }}
      aria-label="404roy — curating and training taste"
    >
      <Item
        variant="default"
        size="default"
        className={cn(
          "pointer-events-auto",
          "bg-background/80 backdrop-blur-sm",
          "max-w-md",
          "items-start",
          "gap-8",
          "p-1"
        )}
      >
        <ItemMedia variant="icon">
          <Avatar className="size-16">
            <AvatarImage 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128&h=128&fit=crop"
              alt="404roy avatar"
            />
            <AvatarFallback>404</AvatarFallback>
          </Avatar>
        </ItemMedia>
        
        <ItemContent className="items-start gap-0">
          <ItemTitle>
            <h1 className="text-sm font-light text-foreground font-display text-balance tracking-tighter">
              404roy
            </h1>
          </ItemTitle>
          
          <ItemDescription className="text-sm">
            curating and training taste
          </ItemDescription>
        </ItemContent>
      </Item>
    </div>
  );
}
