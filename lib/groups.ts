/**
 * Group definitions for 404roy canvas
 * 
 * Defines the 3 groups with their spatial properties:
 * - Center points (x, y coordinates)
 * - Radius (spread of items)
 * - Rotation ranges (visual personality)
 * - Density (spacing personality)
 * 
 * Groups may slightly overlap to create visual bridges.
 */

import type { Group } from "@/types";

/**
 * Group definitions
 * 
 * Centers are defined as percentages of viewport to work
 * across different screen sizes. They'll be converted to
 * pixel values on mount.
 * 
 * Rotation ranges:
 * - UI: almost straight (±1°)
 * - Random: moderate rotation (±4°)
 * - Office: subtle rotation (±2°)
 */
export const GROUPS: Group[] = [
  {
    id: "ui",
    name: "UI Design",
    center: { x: 0.25, y: 0.3 }, // Top-left area
    radius: 300, // pixels
    rotationRange: { min: -1, max: 1 },
    density: "medium",
  },
  {
    id: "random",
    name: "Random",
    center: { x: 0.75, y: 0.3 }, // Top-right area
    radius: 350,
    rotationRange: { min: -4, max: 4 },
    density: "dense",
  },
  {
    id: "office",
    name: "Office",
    center: { x: 0.5, y: 0.7 }, // Bottom-center area
    radius: 320,
    rotationRange: { min: -2, max: 2 },
    density: "sparse",
  },
];

/**
 * Get group by ID
 */
export function getGroupById(id: string): Group | undefined {
  return GROUPS.find((g) => g.id === id);
}

/**
 * Convert group center from percentage to pixel coordinates
 * 
 * @param group - Group definition
 * @param viewportWidth - Viewport width in pixels
 * @param viewportHeight - Viewport height in pixels
 * @returns Pixel coordinates for group center
 */
export function getGroupCenterPixels(
  group: Group,
  viewportWidth: number,
  viewportHeight: number
): { x: number; y: number } {
  return {
    x: group.center.x * viewportWidth,
    y: group.center.y * viewportHeight,
  };
}

