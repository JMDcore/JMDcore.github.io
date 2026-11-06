import type { Viewport, WindowGeometry } from './types';

export const DESKTOP_MARGIN = 12;

function finiteOr(value: number, fallback: number) {
  return Number.isFinite(value) ? value : fallback;
}

export function clampGeometry(
  geometry: WindowGeometry,
  viewport: Viewport,
  minimum: { width: number; height: number },
): WindowGeometry {
  const maxWidth = Math.max(1, viewport.width - DESKTOP_MARGIN * 2);
  const maxHeight = Math.max(1, viewport.height - DESKTOP_MARGIN * 2);
  const minWidth = Math.min(Math.max(1, minimum.width), maxWidth);
  const minHeight = Math.min(Math.max(1, minimum.height), maxHeight);
  const width = Math.min(
    Math.max(finiteOr(geometry.width, minWidth), minWidth),
    maxWidth,
  );
  const height = Math.min(
    Math.max(finiteOr(geometry.height, minHeight), minHeight),
    maxHeight,
  );
  const maxX = Math.max(DESKTOP_MARGIN, viewport.width - width - DESKTOP_MARGIN);
  const maxY = Math.max(DESKTOP_MARGIN, viewport.height - height - DESKTOP_MARGIN);

  return {
    x: Math.min(Math.max(finiteOr(geometry.x, DESKTOP_MARGIN), DESKTOP_MARGIN), maxX),
    y: Math.min(Math.max(finiteOr(geometry.y, DESKTOP_MARGIN), DESKTOP_MARGIN), maxY),
    width,
    height,
  };
}

export function isValidGeometry(value: unknown): value is WindowGeometry {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const geometry = value as Record<string, unknown>;
  const { x, y, width, height } = geometry;
  return (
    typeof x === 'number' &&
    Number.isFinite(x) &&
    typeof y === 'number' &&
    Number.isFinite(y) &&
    typeof width === 'number' &&
    Number.isFinite(width) &&
    width > 0 &&
    typeof height === 'number' &&
    Number.isFinite(height) &&
    height > 0
  );
}
