import * as THREE from 'three';

export interface Bounds {
  x: { min: number; max: number };
  y: { min: number; max: number };
  z: { min: number; max: number };
}

export const PhysicsUtils = {
  /**
   * Simple AABB (Axis-Aligned Bounding Box) collision detection
   */
  checkCollision(obj1Pos: THREE.Vector3, obj1Size: number, obj2Pos: THREE.Vector3, obj2Size: number): boolean {
    const distance = obj1Pos.distanceTo(obj2Pos);
    return distance < (obj1Size + obj2Size) / 2;
  },

  /**
   * Check if car is within track bounds
   */
  isCarOnTrack(carX: number, trackWidth: number): boolean {
    return Math.abs(carX) <= trackWidth / 2;
  },

  /**
   * Calculate distance between two 3D points
   */
  distance3D(p1: [number, number, number], p2: [number, number, number]): number {
    const dx = p1[0] - p2[0];
    const dy = p1[1] - p2[1];
    const dz = p1[2] - p2[2];
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  },

  /**
   * Clamp value between min and max
   */
  clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  },

  /**
   * Linear interpolation
   */
  lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  },

  /**
   * Get bounding box for an object
   */
  getBounds(position: THREE.Vector3, size: number): Bounds {
    return {
      x: { min: position.x - size / 2, max: position.x + size / 2 },
      y: { min: position.y - size / 2, max: position.y + size / 2 },
      z: { min: position.z - size / 2, max: position.z + size / 2 },
    };
  },

  /**
   * Check if two bounding boxes overlap
   */
  boundsOverlap(bounds1: Bounds, bounds2: Bounds): boolean {
    return (
      bounds1.x.min <= bounds2.x.max &&
      bounds1.x.max >= bounds2.x.min &&
      bounds1.y.min <= bounds2.y.max &&
      bounds1.y.max >= bounds2.y.min &&
      bounds1.z.min <= bounds2.z.max &&
      bounds1.z.max >= bounds2.z.min
    );
  },
};

