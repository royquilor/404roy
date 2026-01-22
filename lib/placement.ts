/**
 * Placement logic for 404roy canvas
 * 
 * Calculates initial positions for items based on:
 * - Group center points
 * - Random angle and distance within radius
 * - Rotation within group's range
 * - Random seed per session (new seed on each page refresh)
 * 
 * Special rule: 1-2 "rebel" items may drift toward
 * another group or sit outside their radius to create
 * visual bridges.
 */

import type { CanvasItem, ItemPosition, Group } from "@/types";

/**
 * Generate a random seed for item placement
 * 
 * Generates a new random seed on each call.
 * This ensures items get randomized positions on each page refresh.
 * 
 * Note: We don't persist the seed - each page load gets a fresh random layout.
 * Item positions are still saved to sessionStorage when dragged, but initial
 * placement is always randomized.
 */
export function getRandomSeed(): number {
  // Generate a random seed between 0 and 1,000,000
  return Math.floor(Math.random() * 1000000);
}

/**
 * Simple seeded random number generator
 * 
 * Ensures deterministic positions (same seed = same layout)
 * while maintaining randomness within constraints.
 */
class SeededRandom {
  private seed: number;

  constructor(seed: number = 12345) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }
}

/**
 * Calculate initial position for an item
 * 
 * @param item - Canvas item
 * @param group - Group the item belongs to
 * @param groupCenterPixels - Group center in pixel coordinates
 * @param seed - Optional seed for deterministic placement
 * @param isRebel - Whether this item should drift toward another group
 * @param viewportWidth - Viewport width for rebel drift calculations
 * @param viewportHeight - Viewport height for rebel drift calculations
 * @returns Calculated position and rotation
 */
export function calculateItemPosition(
  item: CanvasItem,
  group: Group,
  groupCenterPixels: { x: number; y: number },
  seed: number = 12345,
  isRebel: boolean = false,
  viewportWidth: number = 1920,
  viewportHeight: number = 1080
): ItemPosition {
  const rng = new SeededRandom(seed + item.id.charCodeAt(0));

  // Calculate distance from center (within radius)
  // Rebels can go slightly outside radius
  const maxDistance = isRebel ? group.radius * 1.2 : group.radius;
  const distance = rng.range(0, maxDistance);

  // Calculate angle (random direction from center)
  const angle = rng.range(0, Math.PI * 2);

  // Calculate position
  let x = groupCenterPixels.x + Math.cos(angle) * distance;
  let y = groupCenterPixels.y + Math.sin(angle) * distance;

  // For rebels, drift toward another group or canvas center
  if (isRebel) {
    // Drift toward canvas center (in pixels)
    const canvasCenter = { x: viewportWidth * 0.5, y: viewportHeight * 0.5 };
    const driftAmount = 0.3; // 30% toward target
    x = x * (1 - driftAmount) + canvasCenter.x * driftAmount;
    y = y * (1 - driftAmount) + canvasCenter.y * driftAmount;
  }

  // Calculate rotation within group's range
  const rotation = rng.range(
    group.rotationRange.min,
    group.rotationRange.max
  );

  return {
    x,
    y,
    rotation,
    zIndex: item.initialZIndex,
  };
}

/**
 * Calculate positions for all items in a group
 * 
 * @param items - Items in the group
 * @param group - Group definition
 * @param groupCenterPixels - Group center in pixels
 * @param seed - Seed for deterministic placement
 * @param viewportWidth - Viewport width
 * @param viewportHeight - Viewport height
 * @returns Map of item ID to position
 */
export function calculateGroupPositions(
  items: CanvasItem[],
  group: Group,
  groupCenterPixels: { x: number; y: number },
  seed: number = 12345,
  viewportWidth: number = 1920,
  viewportHeight: number = 1080
): Map<string, ItemPosition> {
  const positions = new Map<string, ItemPosition>();
  const rng = new SeededRandom(seed);

  // Select 1-2 items to be rebels (drift toward other groups)
  const rebelCount = Math.min(2, Math.floor(items.length * 0.2));
  const rebelIndices = new Set<number>();
  for (let i = 0; i < rebelCount; i++) {
    let index;
    do {
      index = Math.floor(rng.next() * items.length);
    } while (rebelIndices.has(index));
    rebelIndices.add(index);
  }

  items.forEach((item, index) => {
    const isRebel = rebelIndices.has(index);
    const position = calculateItemPosition(
      item,
      group,
      groupCenterPixels,
      seed + index,
      isRebel,
      viewportWidth,
      viewportHeight
    );
    positions.set(item.id, position);
  });

  return positions;
}

/**
 * Ensure minimum spacing between items
 * 
 * Adjusts positions if items are too close together.
 * This prevents overlapping that would hurt readability.
 */
export function adjustForSpacing(
  positions: Map<string, ItemPosition>,
  minSpacing: number = 80
): Map<string, ItemPosition> {
  const adjusted = new Map(positions);
  const items = Array.from(positions.entries());

  for (let i = 0; i < items.length; i++) {
    const [id1, pos1] = items[i];
    for (let j = i + 1; j < items.length; j++) {
      const [id2, pos2] = items[j];
      const dx = pos2.x - pos1.x;
      const dy = pos2.y - pos1.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < minSpacing && distance > 0) {
        // Push items apart
        const angle = Math.atan2(dy, dx);
        const pushDistance = (minSpacing - distance) / 2;
        const pushX = Math.cos(angle) * pushDistance;
        const pushY = Math.sin(angle) * pushDistance;

        const current1 = adjusted.get(id1)!;
        const current2 = adjusted.get(id2)!;

        adjusted.set(id1, {
          ...current1,
          x: current1.x - pushX,
          y: current1.y - pushY,
        });
        adjusted.set(id2, {
          ...current2,
          x: current2.x + pushX,
          y: current2.y + pushY,
        });
      }
    }
  }

  return adjusted;
}
