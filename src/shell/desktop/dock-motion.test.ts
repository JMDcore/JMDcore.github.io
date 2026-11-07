import { afterEach, describe, expect, it, vi } from 'vitest';
import { animateDockLaunch, calculateDockMotion } from './dock-motion';

type AnimateElement = (
  keyframes: Keyframe[] | PropertyIndexedKeyframes | null,
  options?: number | KeyframeAnimationOptions,
) => Animation;

describe('Dock motion field', () => {
  afterEach(() => {
    delete document.documentElement.dataset.motion;
  });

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

  it('keeps a Dock icon in launch state until its two-beat response finishes', async () => {
    const button = document.createElement('button');
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.classList.add('app-icon');
    button.append(icon);
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => { finish = resolve; });
    const animate = vi.fn<AnimateElement>(() => ({ finished, cancel: vi.fn() } as unknown as Animation));
    Object.defineProperty(icon, 'animate', { configurable: true, value: animate });

    const launch = animateDockLaunch(button);

    expect(button).toHaveAttribute('data-dock-launching', 'true');
    expect(animate).toHaveBeenCalledOnce();
    expect(animate.mock.calls[0]?.[1]).toMatchObject({ duration: 520, fill: 'both' });
    finish();
    await launch;
    expect(button).not.toHaveAttribute('data-dock-launching');
  });

  it('skips launch decoration when reduced motion is active', async () => {
    const button = document.createElement('button');
    const animate = vi.fn();
    Object.defineProperty(button, 'animate', { configurable: true, value: animate });
    document.documentElement.dataset.motion = 'reduced';

    await animateDockLaunch(button);

    expect(animate).not.toHaveBeenCalled();
    expect(button).not.toHaveAttribute('data-dock-launching');
  });
});
