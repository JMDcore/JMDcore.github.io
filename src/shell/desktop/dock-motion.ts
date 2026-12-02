import { prefersReducedWindowMotion } from './window-transition';

export interface DockItemMotion {
  influence: number;
  scale: number;
  lift: number;
}

const DEFAULT_RADIUS = 150;
const MAX_SCALE_DELTA = 0.42;
const MAX_LIFT = 18;

function rounded(value: number) {
  return Math.round(value * 10_000) / 10_000;
}

export function calculateDockMotion(
  pointerX: number,
  centres: number[],
  radius = DEFAULT_RADIUS,
): DockItemMotion[] {
  if (!Number.isFinite(pointerX) || !Number.isFinite(radius) || radius <= 0) {
    return centres.map(() => ({ influence: 0, scale: 1, lift: 0 }));
  }

  return centres.map((centre) => {
    const distance = Math.abs(pointerX - centre);
    const progress = Math.max(0, 1 - distance / radius);
    const influence = progress * progress * (3 - 2 * progress);

    return {
      influence: rounded(influence),
      scale: rounded(1 + influence * MAX_SCALE_DELTA),
      lift: rounded(influence * MAX_LIFT),
    };
  });
}

export async function animateDockLaunch(icon: HTMLElement | null) {
  const motionTarget = icon?.querySelector<Element>('.dock__icon-motion, .app-icon') ?? icon;
  if (
    !icon ||
    !motionTarget ||
    prefersReducedWindowMotion() ||
    typeof motionTarget.animate !== 'function'
  ) {
    return;
  }

  motionTarget.getAnimations?.().forEach((activeAnimation) => activeAnimation.cancel());
  icon.dataset.dockLaunching = 'true';
  let animation: Animation | undefined;
  try {
    animation = motionTarget.animate([
      { transform: 'translateY(0) scale(1)', filter: 'brightness(1)', offset: 0 },
      { transform: 'translateY(-14px) scale(1.045)', filter: 'brightness(1.08)', offset: 0.28 },
      { transform: 'translateY(0) scale(0.98)', filter: 'brightness(1.02)', offset: 0.48 },
      { transform: 'translateY(-5px) scale(1.02)', filter: 'brightness(1.06)', offset: 0.7 },
      { transform: 'translateY(0) scale(1)', filter: 'brightness(1)', offset: 1 },
    ], {
      duration: 520,
      easing: 'cubic-bezier(0.2, 0.82, 0.24, 1)',
      fill: 'both',
    });
    await animation.finished;
  } catch {
    // The application launch must not depend on decorative icon motion.
  } finally {
    animation?.cancel?.();
    delete icon.dataset.dockLaunching;
  }
}
