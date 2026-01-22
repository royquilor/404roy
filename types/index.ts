/**
 * Type definitions for 404roy canvas system
 * 
 * Defines the structure for items, groups, and canvas state
 * following the PRD specifications.
 */

/**
 * Group ID - identifies which group an item belongs to
 */
export type GroupId = "ui" | "random" | "office";

/**
 * Group definition
 * 
 * Each group has a center point, radius for spread,
 * rotation range, and density personality.
 */
export interface Group {
  id: GroupId;
  name: string;
  center: { x: number; y: number };
  radius: number;
  rotationRange: { min: number; max: number };
  density: "sparse" | "medium" | "dense";
}

/**
 * Canvas item definition
 * 
 * Represents a single item on the canvas with all required
 * attributes from the PRD.
 */
export interface CanvasItem {
  id: string; // e.g. "ui-1", "brand-2"
  groupId: GroupId;
  groupName: string; // For accessibility
  description: string; // For alt text / aria-label
  imageUrl: string;
  width: number; // Intrinsic dimensions
  height: number;
  minVisualSize: number; // Default: 64×64px
  isAnchor: boolean; // True for 1 item per group
  rotationRange: { min: number; max: number }; // Degrees
  initialZIndex: number;
  url?: string; // Optional URL to view the full website/project
}

/**
 * Item position state
 * 
 * Stores the calculated position and rotation for an item.
 * Used for rendering and persistence.
 */
export interface ItemPosition {
  x: number;
  y: number;
  rotation: number;
  zIndex: number;
}

/**
 * Canvas pan state
 * 
 * Stores the current pan offset of the canvas.
 */
export interface CanvasPan {
  x: number;
  y: number;
}

/**
 * Focus state
 * 
 * Tracks which item is currently focused (centered and scaled).
 */
export interface FocusState {
  itemId: string | null;
  isFocused: boolean;
}

