import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppErrorBoundary } from './AppErrorBoundary';

function BrokenApp(): never {
  throw new Error('boom');
}

describe('AppErrorBoundary', () => {
  it('isolates an app crash and offers a retry without taking down the shell', () => {
    render(<AppErrorBoundary appLabel="Demo"><BrokenApp /></AppErrorBoundary>);

    expect(screen.getByRole('alert')).toHaveTextContent('Demo no ha podido abrirse');
    expect(screen.getByRole('button', { name: 'Reintentar Demo' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar Demo' }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
