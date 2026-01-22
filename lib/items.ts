/**
 * Canvas items data for 404roy
 * 
 * Contains 12-16 items across 4 groups:
 * - UI Design: ~3-5 items
 * - Brand / Posters: ~3-5 items
 * - Interior Design: ~3-5 items
 * - Fonts / Type: ~3-5 items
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
 * Sample items - replace with actual curated content
 * 
 * Using placeholder images for now. In production, these
 * should be actual curated images with proper dimensions.
 */
export const CANVAS_ITEMS: CanvasItem[] = [
  // UI Design group (4 items)
  {
    id: "ui-1",
    groupId: "ui",
    groupName: "UI Design",
    description: "Mobile banking dashboard",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: true,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 1,
  },
  {
    id: "ui-2",
    groupId: "ui",
    groupName: "UI Design",
    description: "E-commerce product page",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 2,
  },
  {
    id: "ui-3",
    groupId: "ui",
    groupName: "UI Design",
    description: "Dashboard analytics interface",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 3,
  },
  {
    id: "ui-4",
    groupId: "ui",
    groupName: "UI Design",
    description: "Mobile app onboarding flow",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -1, max: 1 },
    initialZIndex: 4,
  },

  // Brand / Posters group (4 items)
  {
    id: "brand-1",
    groupId: "brand",
    groupName: "Brand / Posters",
    description: "Brutalist poster for art gallery",
    imageUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&h=800&fit=crop",
    width: 600,
    height: 800,
    minVisualSize: 64,
    isAnchor: true,
    rotationRange: { min: -6, max: 6 },
    initialZIndex: 1,
  },
  {
    id: "brand-2",
    groupId: "brand",
    groupName: "Brand / Posters",
    description: "Typography poster design",
    imageUrl: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&h=800&fit=crop",
    width: 600,
    height: 800,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -6, max: 6 },
    initialZIndex: 2,
  },
  {
    id: "brand-3",
    groupId: "brand",
    groupName: "Brand / Posters",
    description: "Concert poster with bold graphics",
    imageUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&h=800&fit=crop",
    width: 600,
    height: 800,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -6, max: 6 },
    initialZIndex: 3,
  },
  {
    id: "brand-4",
    groupId: "brand",
    groupName: "Brand / Posters",
    description: "Minimalist brand identity poster",
    imageUrl: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&h=800&fit=crop",
    width: 600,
    height: 800,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -6, max: 6 },
    initialZIndex: 4,
  },

  // Interior Design group (3 items)
  {
    id: "interior-1",
    groupId: "interior",
    groupName: "Interior Design",
    description: "Minimalist oak desk",
    imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: true,
    rotationRange: { min: -2, max: 2 },
    initialZIndex: 1,
  },
  {
    id: "interior-2",
    groupId: "interior",
    groupName: "Interior Design",
    description: "Modern living room with natural light",
    imageUrl: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -2, max: 2 },
    initialZIndex: 2,
  },
  {
    id: "interior-3",
    groupId: "interior",
    groupName: "Interior Design",
    description: "Scandinavian bedroom design",
    imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -2, max: 2 },
    initialZIndex: 3,
  },

  // Fonts / Type group (4 items)
  {
    id: "fonts-1",
    groupId: "fonts",
    groupName: "Fonts / Type",
    description: "Grotesque typeface specimen",
    imageUrl: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: true,
    rotationRange: { min: -4, max: 4 },
    initialZIndex: 1,
  },
  {
    id: "fonts-2",
    groupId: "fonts",
    groupName: "Fonts / Type",
    description: "Serif typeface display",
    imageUrl: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -4, max: 4 },
    initialZIndex: 2,
  },
  {
    id: "fonts-3",
    groupId: "fonts",
    groupName: "Fonts / Type",
    description: "Geometric sans-serif specimen",
    imageUrl: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -4, max: 4 },
    initialZIndex: 3,
  },
  {
    id: "fonts-4",
    groupId: "fonts",
    groupName: "Fonts / Type",
    description: "Monospace typeface showcase",
    imageUrl: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=600&fit=crop",
    width: 800,
    height: 600,
    minVisualSize: 64,
    isAnchor: false,
    rotationRange: { min: -4, max: 4 },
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

