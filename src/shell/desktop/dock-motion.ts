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
