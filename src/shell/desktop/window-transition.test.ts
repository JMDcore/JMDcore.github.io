import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  animateWindowGeometry,
  animateWindowFromDock,
  animateWindowToDock,
  buildGenieKeyframes,
  calculateDockVector,
  calculateGeometryFlip,
  prefersReducedWindowMotion,
} from './window-transition';

const windowRect = new DOMRect(100, 50, 800, 600);
const dockRect = new DOMRect(500, 800, 52, 52);
type AnimateElement = (
  keyframes: Keyframe[] | PropertyIndexedKeyframes | null,
  options?: number | KeyframeAnimationOptions,
) => Animation;

describe('Genie window transition geometry', () => {
  it('calculates the inverse transform between two window rectangles', () => {
    const from = new DOMRect(200, 100, 400, 300);
    const to = new DOMRect(0, 0, 800, 600);

    expect(calculateGeometryFlip(from, to)).toEqual({
      x: 0,
      y: -50,
      scaleX: 0.5,
      scaleY: 0.5,
    });
  });

  it('targets the current centre of the application icon', () => {
    expect(calculateDockVector(windowRect, dockRect)).toEqual({ x: 26, y: 476 });
  });

  it('funnels minimize and close keyframes toward the Dock vector', () => {
    const vector = { x: 26, y: 476 };
    const minimize = buildGenieKeyframes('minimize', vector);
    const close = buildGenieKeyframes('close', vector);

    expect(minimize).toHaveLength(4);
    expect(minimize.at(-1)).toMatchObject({
      clipPath: 'polygon(48% 0, 52% 0, 52% 100%, 48% 100%)',
      opacity: 0.18,
      transform: 'translate3d(26px, 476px, 0) scale(0.06, 0.035)',
    });
    expect(close.at(-1)).toMatchObject({
      filter: 'blur(8px) saturate(0.7)',
      opacity: 0,
      transform: 'translate3d(26px, 476px, 0) scale(0.04, 0.025)',
    });
  });

  it('unfolds restore keyframes from the Dock into the window', () => {
    const restore = buildGenieKeyframes('restore', { x: 26, y: 476 });

    expect(restore).toHaveLength(4);
    expect(restore[0]).toMatchObject({
      clipPath: 'polygon(48% 0, 52% 0, 52% 100%, 48% 100%)',
      opacity: 0.18,
      transform: 'translate3d(26px, 476px, 0) scale(0.06, 0.035)',
    });
    expect(restore.at(-1)).toMatchObject({
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      filter: 'blur(0) saturate(1)',
      opacity: 1,
      transform: 'translate3d(0, 0, 0) scale(1, 1)',
    });
  });

  it('gives a newly opened window a longer unfold with a settled final frame', () => {
    const open = buildGenieKeyframes('open', { x: 26, y: 476 });

    expect(open).toHaveLength(5);
    expect(open[0]).toMatchObject({ opacity: 0.18, offset: 0 });
    expect(open[3]).toMatchObject({ opacity: 1, offset: 0.84 });
    expect(open[4]).toMatchObject({ opacity: 1, offset: 1 });
  });
});

describe('Genie window transition runner', () => {
  afterEach(() => {
    delete document.documentElement.dataset.motion;
    vi.unstubAllGlobals();
  });

  it('keeps the transition state until the exit animation finishes', async () => {
    const host = document.createElement('div');
    const element = document.createElement('section');
    const dock = document.createElement('button');
    host.append(element);
    element.getBoundingClientRect = vi.fn(() => windowRect);
    dock.getBoundingClientRect = vi.fn(() => dockRect);
    let finishAnimation!: () => void;
    const finished = new Promise<void>((resolve) => { finishAnimation = resolve; });
    const animate = vi.fn<AnimateElement>(() => ({ finished } as unknown as Animation));
    Object.defineProperty(element, 'animate', { configurable: true, value: animate });

    const transition = animateWindowToDock(element, dock, 'minimize');

    expect(element).toHaveAttribute('data-window-transition', 'minimize');
    expect(host).toHaveAttribute('data-window-transition-host', 'minimize');
    expect(animate).toHaveBeenCalledOnce();
    expect(animate.mock.calls[0]?.[0]).toEqual(buildGenieKeyframes('minimize', { x: 26, y: 476 }));
    expect(animate.mock.calls[0]?.[1]).toMatchObject({ duration: 460, fill: 'both' });

    finishAnimation();
    await transition;
    expect(element).not.toHaveAttribute('data-window-transition');
    expect(host).not.toHaveAttribute('data-window-transition-host');
  });

  it('measures the live rectangles and reverses the motion when restoring', async () => {
    const element = document.createElement('section');
    const dock = document.createElement('button');
    const movedWindow = new DOMRect(240, 90, 620, 480);
    const movedDock = new DOMRect(920, 760, 52, 52);
    const arrivalShiftedWindow = new DOMRect(240, 124, 620, 480);
    element.getBoundingClientRect = vi.fn(() => (
      element.dataset.windowTransition === 'restore' ? movedWindow : arrivalShiftedWindow
    ));
    dock.getBoundingClientRect = vi.fn(() => movedDock);
    const animate = vi.fn<AnimateElement>(() => ({ finished: Promise.resolve() } as unknown as Animation));
    Object.defineProperty(element, 'animate', { configurable: true, value: animate });

    await animateWindowFromDock(element, dock);

    expect(element.getBoundingClientRect).toHaveBeenCalledOnce();
    expect(dock.getBoundingClientRect).toHaveBeenCalledOnce();
    expect(animate.mock.calls[0]?.[0]).toEqual(buildGenieKeyframes('restore', { x: 396, y: 456 }));
    expect(animate.mock.calls[0]?.[1]).toMatchObject({ duration: 420, fill: 'both' });
    expect(element).not.toHaveAttribute('data-window-transition');
  });

  it('labels a new-app unfold separately from a restore', async () => {
    const element = document.createElement('section');
    const dock = document.createElement('button');
    element.getBoundingClientRect = vi.fn(() => windowRect);
    dock.getBoundingClientRect = vi.fn(() => dockRect);
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => { finish = resolve; });
    const animate = vi.fn<AnimateElement>(() => ({ finished } as unknown as Animation));
    Object.defineProperty(element, 'animate', { configurable: true, value: animate });

    const opening = animateWindowFromDock(element, dock, 'open');

    expect(element).toHaveAttribute('data-window-transition', 'open');
    expect(animate.mock.calls[0]?.[1]).toMatchObject({ duration: 520 });
    finish();
    await opening;
  });

  it('holds the geometry transition state until the FLIP animation settles', async () => {
    const element = document.createElement('section');
    const from = new DOMRect(200, 100, 400, 300);
    element.getBoundingClientRect = vi.fn(() => new DOMRect(0, 0, 800, 600));
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => { finish = resolve; });
    const animate = vi.fn<AnimateElement>(() => ({ finished } as unknown as Animation));
    Object.defineProperty(element, 'animate', { configurable: true, value: animate });

    const transition = animateWindowGeometry(element, from);

    expect(element).toHaveAttribute('data-window-geometry-transition', 'true');
    expect(animate.mock.calls[0]?.[0]).toEqual([
      expect.objectContaining({ transform: 'translate3d(0, -50px, 0) scale(0.5, 0.5)', offset: 0 }),
      expect.objectContaining({ transform: 'translate3d(0, 0, 0) scale(1, 1)', offset: 1 }),
    ]);
    expect(animate.mock.calls[0]?.[1]).toMatchObject({ duration: 420, fill: 'both' });
    finish();
    await transition;
    expect(element).not.toHaveAttribute('data-window-geometry-transition');
  });

  it('resolves immediately when animation is unavailable or the Dock target is missing', async () => {
    const element = document.createElement('section');
    Object.defineProperty(element, 'animate', { configurable: true, value: undefined });

    await expect(animateWindowToDock(element, null, 'close')).resolves.toBeUndefined();
    await expect(animateWindowToDock(element, document.createElement('button'), 'close')).resolves.toBeUndefined();
    expect(element).not.toHaveAttribute('data-window-transition');
  });

  it('honours both the JMDCore and operating-system reduced-motion preferences', async () => {
    const element = document.createElement('section');
    const dock = document.createElement('button');
    const animate = vi.fn<AnimateElement>(() => ({ finished: Promise.resolve() } as unknown as Animation));
    Object.defineProperty(element, 'animate', { configurable: true, value: animate });
    document.documentElement.dataset.motion = 'reduced';

    expect(prefersReducedWindowMotion()).toBe(true);
    await animateWindowToDock(element, dock, 'minimize');
    expect(animate).not.toHaveBeenCalled();

    delete document.documentElement.dataset.motion;
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })));
    expect(prefersReducedWindowMotion()).toBe(true);
  });
});
