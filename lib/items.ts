/**
 * Canvas items data for 404roy
 * 
 * Contains 12 items across 3 groups:
 * - UI Design: 5 items
 * - Random: 3 items
 * - Office: 4 items
 * 
 * Each item has:
 * - Unique ID (e.g. "ui-1")
 * - Group assignment
 * - Description for accessibility
 * - Image URL
 * - Dimensions
 * - Rotation range
 * - Anchor flag (1 per group)
 * 
 * Accessible names format: "[Group name]: [brief description]"
 */

import type { CanvasItem } from "@/types";

/**
 * Curated items using local images from /public
 */
export const CANVAS_ITEMS: CanvasItem[] = [
  // UI Design group (5 items)
  {
    id: "ui-1",
    groupId: "ui",
    groupName: "UI Design",
    description: "UI design interface",
    imageUrl: "/ui-1.png",
    width: 1512,
    height: 982,
    minVisualSize: 64,
    isAnchor: true,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 1,
    url: "https://harmonious-crepe-88fa70.netlify.app/",
  },
  {
    id: "ui-2",
    groupId: "ui",
    groupName: "UI Design",
    description: "UI design interface",
    imageUrl: "/ui-2.png",
    width: 1512,
    height: 982,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 2,
    url: "https://harmonious-crepe-88fa70.netlify.app/",
  },
  {
    id: "ui-3",
    groupId: "ui",
    groupName: "UI Design",
    description: "UI design interface",
    imageUrl: "/ui-3.png",
    width: 1512,
    height: 982,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 3,
    url: "https://harmonious-crepe-88fa70.netlify.app/",
  },
  {
    id: "ui-4",
    groupId: "ui",
    groupName: "UI Design",
    description: "UI design interface",
    imageUrl: "/ui-4.png",
    width: 1512,
    height: 945,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 4,
    url: "https://joinembers.framer.website/",
  },
  {
    id: "ui-5",
    groupId: "ui",
    groupName: "UI Design",
    description: "UI design interface",
    imageUrl: "/ui-5.png",
    width: 1512,
    height: 945,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 5,
    url: "https://www.royquilor.com/",
  },

  // Random group (3 items)
  {
    id: "random-1",
    groupId: "random",
    groupName: "Random",
    description: "Curated image",
    imageUrl: "/random-1.jpg",
    width: 1366,
    height: 2048,
    minVisualSize: 64,
    isAnchor: true,
    rotationRange: { min: -4, max: 4 },
    initialZIndex: 1,
  },
  {
    id: "random-2",
    groupId: "random",
    groupName: "Random",
    description: "Curated image",
    imageUrl: "/random-2.jpg",
    width: 768,
    height: 1024,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -4, max: 4 },
    initialZIndex: 2,
  },
  {
    id: "random-3",
    groupId: "random",
    groupName: "Random",
    description: "Curated image",
    imageUrl: "/random-3.jpg",
    width: 1536,
    height: 2048,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -4, max: 4 },
    initialZIndex: 3,
  },

  // Office group (4 items)
  {
    id: "office-1",
    groupId: "office",
    groupName: "Office",
    description: "Office space",
    imageUrl: "/office-1.jpg",
    width: 1536,
    height: 2048,
    minVisualSize: 64,
    isAnchor: true,
    rotationRange: { min: -2, max: 2 },
    initialZIndex: 1,
  },
  {
    id: "office-2",
    groupId: "office",
    groupName: "Office",
    description: "Office space",
    imageUrl: "/office-2.jpg",
    width: 1536,
    height: 2048,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -2, max: 2 },
    initialZIndex: 2,
  },
  {
    id: "office-3",
    groupId: "office",
    groupName: "Office",
    description: "Office space",
    imageUrl: "/office-3.jpg",
    width: 1536,
    height: 2048,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -2, max: 2 },
    initialZIndex: 3,
  },
  {
    id: "office-4",
    groupId: "office",
    groupName: "Office",
    description: "Office space",
    imageUrl: "/office-4.jpg",
    width: 1536,
    height: 2048,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -2, max: 2 },
    initialZIndex: 4,
  },
];

/**
 * Get items by group ID
 */
export function getItemsByGroup(groupId: string): CanvasItem[] {
  return CANVAS_ITEMS.filter((item) => item.groupId === groupId);
}

/**
 * Get item by ID
 */
export function getItemById(id: string): CanvasItem | undefined {
  return CANVAS_ITEMS.find((item) => item.id === id);
}

/**
 * Get accessible name for an item
 * Format: "[Group name]: [brief description]"
 */
export function getItemAccessibleName(item: CanvasItem): string {
  return `${item.groupName}: ${item.description}`;
}

