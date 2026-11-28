import { act } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { createInitialDesktopState } from './defaults';
import { clampGeometry } from './geometry';
import {
  loadPersistedGeometry,
  savePersistedGeometry,
  WINDOW_GEOMETRY_STORAGE_KEY,
} from './persistence';
import { reduceWindowState } from './reducer';
import type { StorageLike } from '../lib/storage';
import type { WindowAction } from './types';
import { useWindowStore } from './store';

class MemoryStorage implements StorageLike {
  private readonly values = new Map<string, string>();

  getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.values.set(key, value);
  }

  removeItem(key: string) {
    this.values.delete(key);
  }
}

const viewport = { width: 1440, height: 900 };

describe('window manager', () => {
  beforeEach(() => window.localStorage.clear());
  it('starts with the approved living desktop composition', () => {
    const initial = createInitialDesktopState({ width: 1920, height: 861 });

    expect(initial.windows.map(({ appId }) => appId)).toEqual([
      'profile',
      'projects',
      'academy',
    ]);
    expect(initial.focusedWindowId).toBe('window-profile');
    expect(initial.windows.map(({ appId, zIndex }) => [appId, zIndex])).toEqual([
      ['profile', 3],
      ['projects', 2],
      ['academy', 1],
    ]);

    expect(initial.windows.find(({ appId }) => appId === 'profile')?.geometry).toEqual({
      x: 42,
      y: 22,
      width: 981,
      height: 710,
    });
    expect(initial.windows.find(({ appId }) => appId === 'projects')?.geometry).toEqual({
      x: 593,
      y: 152,
      width: 850,
      height: 648,
    });
    expect(initial.windows.find(({ appId }) => appId === 'academy')?.geometry).toEqual({
      x: 764,
      y: 65,
      width: 1025,
      height: 547,
    });
  });

  it('opens one window per app and focuses the last requested app', () => {
    const initial = createInitialDesktopState(viewport);
    const opened = reduceWindowState(initial, { type: 'open', appId: 'academy' });
    const openedAgain = reduceWindowState(opened, { type: 'open', appId: 'academy' });

    expect(openedAgain.windows.filter(({ appId }) => appId === 'academy')).toHaveLength(1);
    expect(openedAgain.focusedWindowId).toBe('window-academy');
    expect(openedAgain.windows.at(-1)?.id).toBe('window-academy');
  });

  it('minimizes, restores and closes windows without losing focus consistency', () => {
    const initial = createInitialDesktopState(viewport);
    const minimized = reduceWindowState(initial, {
      type: 'minimize',
      windowId: 'window-profile',
    });
    const restored = reduceWindowState(minimized, {
      type: 'restore',
      windowId: 'window-profile',
    });
    const closed = reduceWindowState(restored, {
      type: 'close',
      windowId: 'window-profile',
    });

    expect(minimized.windows.find(({ id }) => id === 'window-profile')?.minimized).toBe(true);
    expect(minimized.focusedWindowId).not.toBe('window-profile');
    expect(restored.windows.find(({ id }) => id === 'window-profile')?.minimized).toBe(false);
    expect(restored.focusedWindowId).toBe('window-profile');
    expect(closed.windows.some(({ id }) => id === 'window-profile')).toBe(false);
    expect(closed.focusedWindowId).not.toBe('window-profile');
  });

  it('maximizes and restores the exact prior geometry', () => {
    const initial = createInitialDesktopState(viewport);
    const before = initial.windows.find(({ id }) => id === 'window-profile')?.geometry;
    const maximized = reduceWindowState(initial, {
      type: 'toggleMaximize',
      windowId: 'window-profile',
      viewport,
    });
    const restored = reduceWindowState(maximized, {
      type: 'toggleMaximize',
      windowId: 'window-profile',
      viewport,
    });

    expect(maximized.windows.find(({ id }) => id === 'window-profile')).toMatchObject({
      maximized: true,
      geometry: { x: 12, y: 12, width: 1416, height: 876 },
    });
    expect(restored.windows.find(({ id }) => id === 'window-profile')?.geometry).toEqual(before);
  });

  it('keeps ids and z-indices unique during rapid overlapping actions', () => {
    const state = [
      { type: 'open', appId: 'contact' } as const,
      { type: 'open', appId: 'contact' } as const,
      { type: 'focus', windowId: 'window-contact' } as const,
      { type: 'minimize', windowId: 'window-contact' } as const,
      { type: 'restore', windowId: 'window-contact' } as const,
    ].reduce(reduceWindowState, createInitialDesktopState(viewport));

    expect(new Set(state.windows.map(({ id }) => id)).size).toBe(state.windows.length);
    expect(new Set(state.windows.map(({ zIndex }) => zIndex)).size).toBe(state.windows.length);
    expect(state.focusedWindowId).toBe('window-contact');
  });

  it('opens new applications inside the active viewport', () => {
    const compactViewport = { width: 800, height: 600 };
    const action = {
      type: 'open',
      appId: 'settings',
      viewport: compactViewport,
    } satisfies WindowAction;

    const opened = reduceWindowState(
      createInitialDesktopState(compactViewport),
      action,
    );
    const settings = opened.windows.find(({ appId }) => appId === 'settings');

    expect(settings).toBeDefined();
    expect((settings?.geometry.x ?? 0) + (settings?.geometry.width ?? 0)).toBeLessThanOrEqual(788);
    expect((settings?.geometry.y ?? 0) + (settings?.geometry.height ?? 0)).toBeLessThanOrEqual(588);
  });

  it('recomputes maximized bounds and compact geometry when the viewport changes', () => {
    const maximized = reduceWindowState(createInitialDesktopState(viewport), {
      type: 'toggleMaximize',
      windowId: 'window-profile',
      viewport,
    });
    act(() => {
      useWindowStore.setState({ ...maximized, viewport });
      useWindowStore.getState().setViewport({ width: 844, height: 360 });
    });
    const profile = useWindowStore.getState().windows.find(({ appId }) => appId === 'profile');

    expect(profile?.geometry).toEqual({ x: 12, y: 12, width: 820, height: 336 });
  });

  it('expands a maximized window when the viewport grows', () => {
    const compactViewport = { width: 844, height: 360 };
    const maximized = reduceWindowState(createInitialDesktopState(compactViewport), {
      type: 'toggleMaximize',
      windowId: 'window-profile',
      viewport: compactViewport,
    });
    act(() => {
      useWindowStore.setState({ ...maximized, viewport: compactViewport });
      useWindowStore.getState().setViewport(viewport);
    });

    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'profile')?.geometry)
      .toEqual({ x: 12, y: 12, width: 1416, height: 876 });
  });

  it('clamps invalid and off-screen geometry into the visible viewport', () => {
    expect(
      clampGeometry(
        { x: 2000, y: -400, width: -10, height: 2000 },
        { width: 1000, height: 700 },
        { width: 400, height: 300 },
      ),
    ).toEqual({ x: 588, y: 12, width: 400, height: 676 });
  });
});

describe('window geometry persistence', () => {
  beforeEach(() => window.localStorage.clear());
  it('stores geometry only and clamps it when loading into a smaller viewport', () => {
    const storage = new MemoryStorage();
    const initial = createInitialDesktopState(viewport);
    savePersistedGeometry(storage, initial.windows);

    const loaded = loadPersistedGeometry(storage, { width: 800, height: 600 });

    expect(loaded.profile).toBeDefined();
    expect(loaded.profile?.x).toBeLessThanOrEqual(308);
    expect(loaded.profile).not.toHaveProperty('minimized');
    expect(loaded.profile).not.toHaveProperty('zIndex');
  });

  it('ignores geometry from the previous small-window layout', () => {
    const storage = new MemoryStorage();
    storage.setItem(WINDOW_GEOMETRY_STORAGE_KEY, JSON.stringify({
      version: 1,
      geometry: {
        profile: { x: 110, y: 72, width: 760, height: 570 },
      },
    }));

    expect(loadPersistedGeometry(storage, viewport)).toEqual({});
  });

  it.each([
    ['broken JSON', '{not-json'],
    ['old version', JSON.stringify({ version: 0, geometry: {} })],
    [
      'invalid numbers',
      JSON.stringify({
        version: 1,
        geometry: { profile: { x: null, y: -3, width: -10, height: null } },
      }),
    ],
  ])('recovers safely from %s', (_label, value) => {
    const storage = new MemoryStorage();
    storage.setItem(WINDOW_GEOMETRY_STORAGE_KEY, value);

    expect(() => loadPersistedGeometry(storage, viewport)).not.toThrow();
    expect(loadPersistedGeometry(storage, viewport)).toEqual({});
  });

  it('keeps normal geometry after close/reopen and does not persist maximized bounds', () => {
    const normal = { x: 48, y: 52, width: 620, height: 410 };
    act(() => {
      useWindowStore.getState().resetDesktop(viewport);
      useWindowStore.getState().dispatch({ type: 'open', appId: 'terminal' });
      useWindowStore.getState().dispatch({
        type: 'setGeometry',
        windowId: 'window-terminal',
        geometry: normal,
        viewport,
      });
      useWindowStore.getState().dispatch({
        type: 'toggleMaximize',
        windowId: 'window-terminal',
        viewport,
      });
      useWindowStore.getState().dispatch({ type: 'close', windowId: 'window-terminal' });
      useWindowStore.getState().dispatch({ type: 'open', appId: 'terminal' });
    });

    expect(useWindowStore.getState().windows.find(({ appId }) => appId === 'terminal')?.geometry).toEqual(normal);
  });

  it('replaces corrupt stored geometry on the next successful save', () => {
    const storage = new MemoryStorage();
    storage.setItem(WINDOW_GEOMETRY_STORAGE_KEY, '{broken');

    savePersistedGeometry(storage, createInitialDesktopState(viewport).windows);

    expect(loadPersistedGeometry(storage, viewport).profile).toBeDefined();
  });
});
