import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrandMark } from './BrandMark';

describe('BrandMark', () => {
  it('renders the Execution Core symbol with two brackets and its green core', () => {
    const { container } = render(<BrandMark variant="symbol" />);
    const symbol = container.querySelector<SVGSVGElement>('[data-brand-mark="symbol"]');

    expect(symbol).toBeInTheDocument();
    expect(symbol?.querySelectorAll('[data-brand-bracket]')).toHaveLength(2);
    expect(symbol?.querySelector('[data-brand-core]')).toHaveAttribute('fill', '#63d8a3');
  });

  it('renders the complete developer wordmark', () => {
    const { container } = render(<BrandMark variant="wordmark" />);

    expect(container.querySelector('[data-brand-mark="wordmark"]')).toHaveTextContent(
      'jmd.core()',
    );
  });

  it('is decorative by default and named when a title is provided', () => {
    const { rerender } = render(<BrandMark variant="symbol" />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();

    rerender(<BrandMark variant="symbol" title="JMDCore" />);

    expect(screen.getByRole('img', { name: 'JMDCore' })).toBeInTheDocument();
  });

  it('does not create duplicate SVG identifiers when repeated', () => {
    const { container } = render(
      <>
        <BrandMark variant="symbol" />
        <BrandMark variant="symbol" />
      </>,
    );
    const ids = [...container.querySelectorAll<SVGElement>('[id]')].map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
