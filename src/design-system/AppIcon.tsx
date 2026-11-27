import { useId, type CSSProperties, type ReactNode } from 'react';
import type { AppId } from '../apps/registry';

export type AppIconId = AppId | 'mission';

interface AppIconProps {
  iconId: AppIconId;
  className?: string;
  size?: number;
}

const palettes: Record<AppIconId, [string, string, string]> = {
  profile: ['#b9e8ff', '#628bd7', '#d9b8ff'],
  projects: ['#c7afff', '#7659db', '#75c8ff'],
  'agent-office': ['#d8fff0', '#367f75', '#8c7af0'],
  academy: ['#ffd4a7', '#e8787d', '#b681e8'],
  terminal: ['#426e68', '#122b2b', '#70e3bc'],
  monitor: ['#a2f5da', '#2b9da1', '#5fb9eb'],
  finder: ['#a6e9ff', '#4d91e4', '#97bcff'],
  timeline: ['#ffc5dd', '#ba6fc0', '#7d83e3'],
  cv: ['#ffd998', '#e78066', '#d39bd5'],
  contact: ['#9deee0', '#318eaa', '#80a9ec'],
  settings: ['#dce7ef', '#73899f', '#a7b6ce'],
  mission: ['#f2f9ff', '#9db8da', '#c6aee8'],
};

function Glyph({ iconId, accentId }: { iconId: AppIconId; accentId: string }) {
  const common = {
    fill: 'none',
    stroke: 'white',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 3,
  };

  const glyphs: Record<AppIconId, ReactNode> = {
    profile: (
      <>
        <circle cx="32" cy="25" r="8" fill="rgb(255 255 255 / 0.92)" />
        <path d="M18 47c2.6-8 8.3-12 14-12s11.4 4 14 12" {...common} strokeWidth="4" />
        <path d="m46 17 1.2 3.2 3.2 1.2-3.2 1.2-1.2 3.2-1.2-3.2-3.2-1.2 3.2-1.2Z" fill={`url(#${accentId})`} />
      </>
    ),
    projects: (
      <>
        <rect x="16" y="17" width="25" height="19" rx="5" fill="rgb(255 255 255 / 0.33)" stroke="white" strokeWidth="2.5" />
        <rect x="23" y="26" width="25" height="20" rx="5" fill="rgb(255 255 255 / 0.72)" stroke="white" strokeWidth="2.5" />
        <path d="M29 33h13M29 39h8" {...common} strokeWidth="2.5" />
      </>
    ),
    'agent-office': (
      <>
        <rect x="13" y="16" width="38" height="31" rx="9" fill="rgb(8 35 38 / 0.24)" stroke="rgb(255 255 255 / 0.76)" strokeWidth="2.2" />
        <circle cx="25" cy="29" r="3" fill="white" />
        <circle cx="39" cy="29" r="3" fill="white" />
        <path d="M24 39h16M32 16V10M28 10h8" {...common} strokeWidth="2.8" />
        <path d="M18 48v5M46 48v5" {...common} strokeWidth="2.5" />
        <circle cx="49" cy="17" r="4" fill={`url(#${accentId})`} stroke="white" strokeWidth="1.5" />
      </>
    ),
    academy: (
      <>
        <path d="m12 27 20-10 20 10-20 10Z" fill="rgb(255 255 255 / 0.9)" stroke="white" strokeWidth="2" />
        <path d="M21 33v9c6 5 16 5 22 0v-9M52 28v12" {...common} strokeWidth="2.6" />
        <circle cx="52" cy="43" r="2.2" fill={`url(#${accentId})`} />
      </>
    ),
    terminal: (
      <>
        <rect x="13" y="16" width="38" height="32" rx="8" fill="rgb(5 25 25 / 0.24)" stroke="rgb(255 255 255 / 0.68)" strokeWidth="2" />
        <path d="m22 27 6 5-6 5M33 38h10" {...common} strokeWidth="3.2" />
        <circle cx="20" cy="21" r="1.5" fill="#ff9a91" />
        <circle cx="25" cy="21" r="1.5" fill="#ffe18b" />
      </>
    ),
    monitor: (
      <>
        <path d="M12 36h9l4-12 7 22 6-17 4 7h10" {...common} strokeWidth="3.4" />
        <circle cx="32" cy="32" r="19" fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="2" />
      </>
    ),
    finder: (
      <>
        <path d="M14 18h15l4 5h17v25H14Z" fill="rgb(255 255 255 / 0.82)" stroke="white" strokeWidth="2.4" />
        <path d="M33 23v25" stroke={`url(#${accentId})`} strokeWidth="2" />
        <circle cx="25" cy="32" r="1.8" fill="#4b79bc" />
        <circle cx="41" cy="32" r="1.8" fill="#4b79bc" />
        <path d="M24 40c4.5 4 11.5 4 16 0" fill="none" stroke="#4b79bc" strokeLinecap="round" strokeWidth="2.3" />
      </>
    ),
    timeline: (
      <>
        <path d="M15 42c8-1 7-19 17-19 9 0 8 17 17 17" {...common} strokeWidth="3" />
        <circle cx="15" cy="42" r="4" fill="white" />
        <circle cx="32" cy="23" r="4" fill="white" />
        <circle cx="49" cy="40" r="4" fill="white" />
        <path d="M17 17h13" stroke="rgb(255 255 255 / 0.55)" strokeLinecap="round" strokeWidth="2" />
      </>
    ),
    cv: (
      <>
        <path d="M19 13h18l9 9v29H19Z" fill="rgb(255 255 255 / 0.86)" stroke="white" strokeWidth="2.4" />
        <path d="M37 13v10h9" fill="none" stroke={`url(#${accentId})`} strokeWidth="2.3" />
        <circle cx="28" cy="29" r="4" fill={`url(#${accentId})`} />
        <path d="M23 38c2-4 8-4 10 0M24 44h15" fill="none" stroke={`url(#${accentId})`} strokeLinecap="round" strokeWidth="2.2" />
      </>
    ),
    contact: (
      <>
        <path d="m12 29 41-14-15 38-7-15Z" fill="rgb(255 255 255 / 0.9)" stroke="white" strokeLinejoin="round" strokeWidth="2.2" />
        <path d="m31 38 22-23-28 18" fill="none" stroke={`url(#${accentId})`} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" />
      </>
    ),
    settings: (
      <>
        <circle cx="32" cy="32" r="15" fill="rgb(255 255 255 / 0.25)" stroke="white" strokeWidth="3" />
        <circle cx="32" cy="32" r="6" fill="white" />
        <path d="M32 11v6M32 47v6M11 32h6M47 32h6M17 17l4 4M43 43l4 4M47 17l-4 4M21 43l-4 4" {...common} strokeWidth="3.5" />
      </>
    ),
    mission: (
      <>
        <rect x="14" y="14" width="15" height="15" rx="4" fill="rgb(255 255 255 / 0.88)" />
        <rect x="35" y="14" width="15" height="15" rx="4" fill="rgb(255 255 255 / 0.52)" stroke="white" strokeWidth="1.5" />
        <rect x="14" y="35" width="15" height="15" rx="4" fill="rgb(255 255 255 / 0.52)" stroke="white" strokeWidth="1.5" />
        <rect x="35" y="35" width="15" height="15" rx="4" fill="rgb(255 255 255 / 0.88)" />
      </>
    ),
  };

  return <g data-icon-glyph="">{glyphs[iconId]}</g>;
}

export function AppIcon({ iconId, className = '', size }: AppIconProps) {
  const instanceId = useId().replaceAll(':', '');
  const baseId = `app-icon-${iconId}-${instanceId}`;
  const surfaceId = `${baseId}-surface`;
  const accentId = `${baseId}-accent`;
  const shineId = `${baseId}-shine`;
  const shadowId = `${baseId}-shadow`;
  const [light, dark, accent] = palettes[iconId];
  const style = size ? ({ '--app-icon-size': `${size}px` } as CSSProperties) : undefined;

  return (
    <svg
      className={`app-icon ${className}`.trim()}
      viewBox="0 0 64 64"
      role="img"
      aria-hidden="true"
      focusable="false"
      data-app-icon={iconId}
      style={style}
    >
      <defs>
        <linearGradient id={surfaceId} x1="10" y1="6" x2="55" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor={light} />
          <stop offset="0.57" stopColor={dark} />
          <stop offset="1" stopColor={accent} />
        </linearGradient>
        <linearGradient id={accentId} x1="18" y1="16" x2="48" y2="49" gradientUnits="userSpaceOnUse">
          <stop stopColor={dark} />
          <stop offset="1" stopColor={accent} />
        </linearGradient>
        <radialGradient id={shineId} cx="0" cy="0" r="1" gradientTransform="translate(22 12) rotate(55) scale(45)">
          <stop stopColor="white" stopOpacity="0.72" />
          <stop offset="0.68" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <filter id={shadowId} x="-20%" y="-20%" width="140%" height="155%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#223858" floodOpacity="0.27" />
        </filter>
      </defs>
      <g className="app-icon__body" filter={`url(#${shadowId})`} data-icon-layer="body">
        <rect className="app-icon__surface" x="4" y="4" width="56" height="56" rx="17" fill={`url(#${surfaceId})`} />
        <circle className="app-icon__aura" cx="19" cy="14" r="24" fill={`url(#${shineId})`} />
        <path className="app-icon__gloss" d="M11 26C14 12 25 7 40 9c7 1 12 4 15 9-11-3-19 7-29 8-6 1-11 1-15 0Z" fill="rgb(255 255 255 / 0.13)" />
        <rect x="5" y="5" width="54" height="54" rx="16" fill="none" stroke="rgb(255 255 255 / 0.54)" />
        <g className="app-icon__glyph" data-icon-layer="glyph">
          <Glyph iconId={iconId} accentId={accentId} />
        </g>
      </g>
    </svg>
  );
}
