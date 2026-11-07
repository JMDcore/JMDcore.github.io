import { describe, expect, it } from 'vitest';
import { calculateDockMotion } from './dock-motion';

describe('Dock motion field', () => {
  it('creates a smooth influence wave around the pointer', () => {
    expect(calculateDockMotion(100, [100, 175, 250])).toEqual([
      { influence: 1, scale: 1.42, lift: 18 },
      { influence: 0.5, scale: 1.21, lift: 9 },
      { influence: 0, scale: 1, lift: 0 },
    ]);
  });

  it('treats an invalid radius as a resting Dock', () => {
    expect(calculateDockMotion(100, [100, 120], 0)).toEqual([
      { influence: 0, scale: 1, lift: 0 },
      { influence: 0, scale: 1, lift: 0 },
    ]);
  });
});
