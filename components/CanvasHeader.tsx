"use client";

/**
 * CanvasHeader component - Center Card Hero
 * 
 * Identity and contact node for the 404roy canvas.
 * Displays at viewport center as a presence, not a component.
 * 
 * Layout: [ Avatar ]   404roy
 *         Designing inside the chaos
 * 
 * Features:
 * - Fixed position at viewport center
 * - Fixed width of 300px to prevent resizing
 * - Avatar links to X profile (higher z-index)
 * - Card hover: text and avatar swap positions using translateX, text changes to "Copy email"
 * - Card click: copies email, text shows "Copied email" then reverts
 * - Keyboard accessible
 */

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function CanvasHeader() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const email = "roy@quilor.com";
  const xProfileUrl = "https://x.com/RoyQuilor";
  
  // Handle email copy
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      // Reset "Copied email" text after 1.5s
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };
  
  // Determine text to display based on state
  const getSubtext = () => {
    if (copied) return "Copied email";
    if (isHovered) return "Copy email";
    return "Designing inside the chaos";
  };
  
  return (
    <div
      className="fixed z-[100] pointer-events-none"
      style={{
        // Position at viewport center using CSS
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
      }}
      aria-label="404roy — Designing inside the chaos"
    >
      <motion.button
        onClick={handleCopyEmail}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="pointer-events-auto flex items-center gap-4 bg-background/80 backdrop-blur-sm pl-1 pr-1 pt-1 pb-1 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-[300px]"
        aria-label={copied ? "Email copied" : "Copy email address"}
        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
        transition={{ duration: 0.1 }}
      >
        {/* Avatar - links to X profile with higher z-index, on the left by default, moves right on hover */}
        <motion.a
          href={xProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center relative z-10"
          aria-label="Open X profile"
          onClick={(e) => e.stopPropagation()} // Prevent card click when clicking avatar
          animate={shouldReduceMotion ? {} : { 
            x: isHovered ? 228 : 0, // Move right by text width (212px) + gap (16px)
            rotate: isHovered ? 360 : 0 
          }}
          transition={{ 
            x: {
              duration: 0.7,
              ease: "easeInOut"
            },
            rotate: {
              duration: 0.7,
              delay: 0.1, // Slight delay to see the transition
              ease: "easeInOut" 
            }
          }}
          whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
        >
          <Avatar className="size-16 cursor-pointer">
            <AvatarImage 
              src="/roy-quilor.jpg"
              alt="404roy avatar"
            />
            <AvatarFallback>404</AvatarFallback>
          </Avatar>
        </motion.a>
        
        {/* Text container - on the right by default, moves left on hover */}
        <motion.div 
          className="flex flex-col items-start gap-0 flex-1"
          animate={shouldReduceMotion ? {} : { 
            x: isHovered ? -80 : 0, // Move left by avatar width (64px) + gap (16px)
            paddingLeft: isHovered ? 24 : 0 // Add 24px left padding when hovered
          }}
          transition={{ 
            duration: 0.7, 
            ease: "easeInOut" 
          }}
        >
          <h1 className="text-sm font-light text-foreground font-display text-balance tracking-tighter">
            404roy
          </h1>
          <motion.p 
            className="text-sm text-muted-foreground font-normal whitespace-nowrap"
            key={getSubtext()} // Force re-render on text change for smooth transition
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {getSubtext()}
          </motion.p>
        </motion.div>
      </motion.button>
    </div>
  );
}
