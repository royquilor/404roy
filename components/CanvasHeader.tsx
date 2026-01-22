"use client";

/**
 * CanvasHeader component - Center Card Hero
 * 
 * Identity and contact node for the 404roy canvas.
 * Displays at viewport center as a presence, not a component.
 * 
 * Layout: [ Avatar ]   404roy   [ Email Icon ]
 *         Designing inside the chaos
 * 
 * Features:
 * - Fixed position at viewport center
 * - Avatar links to X profile
 * - Email icon copies email to clipboard
 * - No background card, borders, or buttons
 * - Subtle hover feedback
 * - Keyboard accessible
 */

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

export function CanvasHeader() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const email = "roy@quilor.com";
  const xProfileUrl = "https://x.com/RoyQuilor";
  
  // Handle email copy
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      // Reset "Copied" tooltip after 1.5s
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };
  
  return (
    <div
      className="fixed z-30 pointer-events-none"
      style={{
        // Position at viewport center using CSS
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
      }}
      aria-label="404roy — Designing inside the chaos"
    >
      <div className="pointer-events-auto flex items-center gap-4 bg-background/80 backdrop-blur-sm pl-1 pr-6 pt-1 pb-1 rounded-full">
        {/* Avatar - links to X profile */}
        <motion.a
          href={xProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center"
          aria-label="Open X profile"
          whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
          transition={{ duration: 0.1 }}
        >
          <Avatar className="size-16 cursor-pointer">
            <AvatarImage 
              src="/roy-quilor.jpg"
              alt="404roy avatar"
            />
            <AvatarFallback>404</AvatarFallback>
          </Avatar>
        </motion.a>
        
        {/* Name and value prop */}
        <div className="flex flex-col items-start gap-0">
          <h1 className="text-sm font-light text-foreground font-display text-balance tracking-tighter">
            404roy
          </h1>
          <p className="text-sm text-muted-foreground font-normal whitespace-nowrap">
            Designing inside the chaos
          </p>
        </div>
        
        {/* Email icon - copies email to clipboard */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.button
              onClick={handleCopyEmail}
              className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              aria-label={copied ? "Email copied" : "Copy email address"}
              whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              transition={{ duration: 0.1 }}
            >
              {copied ? (
                // Checkmark/tick icon - shown when email is copied
                <svg
                  className="size-5 text-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                // Email icon - default state
                <svg
                  className="size-5 text-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              )}
            </motion.button>
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={8}>
            {copied ? "Copied" : "Copy email"}
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
