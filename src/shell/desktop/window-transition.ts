export type WindowExitKind = 'minimize' | 'close';
export type WindowArrivalKind = 'restore' | 'open';

export interface DockVector {
  x: number;
  y: number;
}

export interface GeometryFlip {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
}

const FULL_CLIP = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
const TAPERED_CLIP = 'polygon(7% 0, 93% 0, 78% 100%, 22% 100%)';
const FUNNEL_CLIP = 'polygon(25% 0, 75% 0, 58% 100%, 42% 100%)';
const PINCHED_CLIP = 'polygon(48% 0, 52% 0, 52% 100%, 48% 100%)';
const transitionDurations = {
  minimize: 460,
  close: 320,
  restore: 420,
  open: 520,
} as const;

function rounded(value: number) {
  return Math.round(value * 100) / 100;
}

function transform(x: number, y: number, scaleX: number, scaleY: number) {
  const xValue = rounded(x);
  const yValue = rounded(y);
  return `translate3d(${xValue === 0 ? 0 : `${xValue}px`}, ${yValue === 0 ? 0 : `${yValue}px`}, 0) scale(${scaleX}, ${scaleY})`;
}

export function calculateDockVector(windowRect: DOMRect, dockRect: DOMRect): DockVector {
  return {
    x: rounded(dockRect.left + dockRect.width / 2 - (windowRect.left + windowRect.width / 2)),
    y: rounded(dockRect.top + dockRect.height / 2 - (windowRect.top + windowRect.height / 2)),
  };
}

export function calculateGeometryFlip(from: DOMRect, to: DOMRect): GeometryFlip {
  const fromCentreX = from.left + from.width / 2;
  const fromCentreY = from.top + from.height / 2;
  const toCentreX = to.left + to.width / 2;
  const toCentreY = to.top + to.height / 2;

  return {
    x: rounded(fromCentreX - toCentreX),
    y: rounded(fromCentreY - toCentreY),
    scaleX: rounded(to.width > 0 ? from.width / to.width : 1),
    scaleY: rounded(to.height > 0 ? from.height / to.height : 1),
  };
}

export function buildGenieKeyframes(
  kind: WindowExitKind | WindowArrivalKind,
  vector: DockVector,
): Keyframe[] {
  const normal: Keyframe = {
    clipPath: FULL_CLIP,
    filter: 'blur(0) saturate(1)',
    opacity: 1,
    transform: transform(0, 0, 1, 1),
    transformOrigin: '50% 50%',
    offset: 0,
  };
  const tapered: Keyframe = {
    clipPath: TAPERED_CLIP,
    filter: 'blur(0.4px) saturate(0.98)',
    opacity: 0.98,
    transform: transform(vector.x * 0.14, vector.y * 0.12, 0.9, 0.86),
    offset: 0.34,
  };
  const funnel: Keyframe = {
    clipPath: FUNNEL_CLIP,
    filter: 'blur(1.7px) saturate(0.88)',
    opacity: 0.8,
    transform: transform(vector.x * 0.62, vector.y * 0.61, 0.46, 0.31),
    offset: 0.74,
  };
  const minimized: Keyframe = {
    clipPath: PINCHED_CLIP,
    filter: 'blur(4px) saturate(0.78)',
    opacity: 0.18,
    transform: transform(vector.x, vector.y, 0.06, 0.035),
    offset: 1,
  };

  if (kind === 'open') {
    return [
      { ...minimized, offset: 0 },
      { ...funnel, opacity: 0.72, offset: 0.24 },
      { ...tapered, offset: 0.58 },
      {
        ...normal,
        transform: transform(0, -3, 1.018, 1.012),
        offset: 0.84,
      },
      { ...normal, offset: 1 },
    ];
  }

  if (kind === 'restore') {
    return [
      { ...minimized, offset: 0 },
      { ...funnel, offset: 0.28 },
      { ...tapered, offset: 0.66 },
      { ...normal, offset: 1 },
    ];
  }

  if (kind === 'close') {
    return [
      normal,
      { ...tapered, opacity: 0.9 },
      { ...funnel, filter: 'blur(3px) saturate(0.8)', opacity: 0.54 },
      {
        ...minimized,
        filter: 'blur(8px) saturate(0.7)',
        opacity: 0,
        transform: transform(vector.x, vector.y, 0.04, 0.025),
      },
    ];
  }

  return [normal, tapered, funnel, minimized];
}

export function prefersReducedWindowMotion() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.motion === 'reduced') {
    return true;
  }
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

async function runGenieTransition(
  element: HTMLElement | null,
  dock: HTMLElement | null,
  kind: WindowExitKind | WindowArrivalKind,
) {
  if (
    !element ||
    !dock ||
    prefersReducedWindowMotion() ||
    typeof element.animate !== 'function'
  ) {
    return;
  }

  const host = element.parentElement;
  const dockTarget = dock.querySelector<HTMLElement>('.dock__icon-motion') ?? dock;
  element.dataset.windowTransition = kind;
  if (host) host.dataset.windowTransitionHost = kind;
  let animation: Animation | undefined;
  try {
    // A freshly restored window can still be running its CSS arrival animation.
    // Cancel it before measuring so the Genie starts from the settled frame.
    element.getAnimations?.().forEach((activeAnimation) => activeAnimation.cancel());
    const vector = calculateDockVector(
      element.getBoundingClientRect(),
      dockTarget.getBoundingClientRect(),
    );
    animation = element.animate(buildGenieKeyframes(kind, vector), {
      duration: transitionDurations[kind],
      easing: kind === 'restore' || kind === 'open'
        ? 'cubic-bezier(0.16, 0.84, 0.28, 1)'
        : 'cubic-bezier(0.32, 0, 0.18, 1)',
      fill: 'both',
    });
    await animation.finished;
  } catch {
    // Decorative motion must never block the underlying window action.
  } finally {
    animation?.cancel?.();
    delete element.dataset.windowTransition;
    if (host) delete host.dataset.windowTransitionHost;
  }
}

export function animateWindowToDock(
  element: HTMLElement | null,
  dock: HTMLElement | null,
  kind: WindowExitKind,
) {
  return runGenieTransition(element, dock, kind);
}

export function animateWindowFromDock(
  element: HTMLElement | null,
  dock: HTMLElement | null,
  kind: WindowArrivalKind = 'restore',
) {
  return runGenieTransition(element, dock, kind);
}

export async function animateWindowGeometry(
  element: HTMLElement | null,
  from: DOMRect,
) {
  if (
    !element ||
    prefersReducedWindowMotion() ||
    typeof element.animate !== 'function'
  ) {
    return;
  }

  element.dataset.windowGeometryTransition = 'true';
  let animation: Animation | undefined;
  try {
    element.getAnimations?.().forEach((activeAnimation) => activeAnimation.cancel());
    const flip = calculateGeometryFlip(from, element.getBoundingClientRect());
    animation = element.animate([
      {
        filter: 'saturate(0.92) brightness(0.98)',
        opacity: 0.92,
        transform: transform(flip.x, flip.y, flip.scaleX, flip.scaleY),
        transformOrigin: '50% 50%',
        offset: 0,
      },
      {
        filter: 'saturate(1) brightness(1)',
        opacity: 1,
        transform: transform(0, 0, 1, 1),
        transformOrigin: '50% 50%',
        offset: 1,
      },
    ], {
      duration: 420,
      easing: 'cubic-bezier(0.18, 0.88, 0.24, 1)',
      fill: 'both',
    });
    await animation.finished;
  } catch {
    // Geometry state is already committed; decorative interpolation may fail safely.
  } finally {
    animation?.cancel?.();
    delete element.dataset.windowGeometryTransition;
  }
}
