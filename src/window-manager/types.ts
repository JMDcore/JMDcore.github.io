import type { AppId } from '../apps/registry';

export interface Viewport {
  width: number;
  height: number;
}

export interface WindowGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WindowInstance {
  id: string;
  appId: AppId;
  geometry: WindowGeometry;
  restoreGeometry?: WindowGeometry;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
}

export interface DesktopState {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  nextZIndex: number;
}

export type WindowAction =
  | { type: 'open'; appId: AppId; viewport?: Viewport }
  | { type: 'focus'; windowId: string }
  | { type: 'minimize'; windowId: string }
  | { type: 'restore'; windowId: string }
  | { type: 'toggleMaximize'; windowId: string; viewport: Viewport }
  | { type: 'close'; windowId: string }
  | {
      type: 'setGeometry';
      windowId: string;
      geometry: WindowGeometry;
      viewport: Viewport;
    };
