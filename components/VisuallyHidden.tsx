/**
 * VisuallyHidden component
 * 
 * Utility component for screen reader-only content.
 * Content is visually hidden but accessible to assistive technologies.
 */

import * as React from "react";

interface VisuallyHiddenProps {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  id?: string;
}

export function VisuallyHidden({
  children,
  as: Component = "span",
  className = "",
  id,
}: VisuallyHiddenProps) {
  return (
    <Component
      id={id}
      className={`sr-only ${className}`}
      style={{
        position: "absolute",
        width: "1px",
        height: "1px",
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        borderWidth: 0,
      }}
    >
      {children}
    </Component>
  );
}

