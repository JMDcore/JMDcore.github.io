import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppIcon, type AppIconId } from './AppIcon';

const icons: AppIconId[] = [
  'profile',
  'projects',
  'agent-office',
  'academy',
  'terminal',
  'monitor',
  'finder',
  'timeline',
  'cv',
  'contact',
  'settings',
  'mission',
];

describe('AppIcon', () => {
  it('renders a bespoke, decorative symbol for every application', () => {
    const { container } = render(<>{icons.map((iconId) => <AppIcon key={iconId} iconId={iconId} />)}</>);
    const renderedIcons = [...container.querySelectorAll<SVGSVGElement>('[data-app-icon]')];

    expect(renderedIcons).toHaveLength(icons.length);
    expect(renderedIcons.map((icon) => icon.dataset.appIcon)).toEqual(icons);
    expect(renderedIcons.every((icon) => icon.getAttribute('aria-hidden') === 'true')).toBe(true);
    expect(renderedIcons.every((icon) => icon.querySelector('[data-icon-glyph]'))).toBe(true);
  });

  it('keeps SVG paint identifiers unique when several icons share the page', () => {
    const { container } = render(<>{icons.map((iconId) => <AppIcon key={iconId} iconId={iconId} />)}</>);
    const paintIds = [...container.querySelectorAll<SVGElement>('linearGradient[id], radialGradient[id], filter[id]')]
      .map((element) => element.id);

    expect(new Set(paintIds).size).toBe(paintIds.length);
  });
});
