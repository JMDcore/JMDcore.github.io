import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { PortfolioRouter } from '../routing/PortfolioRouter';
import { AcademyApp } from './academy/AcademyApp';
import { ContactApp } from './contact/ContactApp';
import { ProfileApp } from './profile/ProfileApp';
import { ProjectsApp } from './projects/ProjectsApp';

describe('primary portfolio apps', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '#/');
  });

  it('presents the profile, focus, education and verified public links', () => {
    render(<ProfileApp />);

    expect(screen.getByRole('heading', { name: 'José Miguel Díaz' })).toBeInTheDocument();
    expect(screen.getByText('Software')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Grado en Ingeniería Informática' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/JMDcore',
    );
    expect(screen.getByText('3 proyectos')).toBeInTheDocument();
    expect(screen.getByText('4 capacidades')).toBeInTheDocument();
    expect(screen.getByText('1 credencial verificada')).toBeInTheDocument();
  });

  it('opens the linked ClientFlow project detail', () => {
    window.history.replaceState(null, '', '#/projects/clientflow');

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    expect(screen.getByRole('heading', { name: 'ClientFlow' })).toBeInTheDocument();
    expect(screen.getByText(/CRM ligero para organizar clientes/)).toBeInTheDocument();
    expect(screen.getByText('MVP funcional')).toBeInTheDocument();
  });

  it('presents every project as an honest case study without inventing links', () => {
    window.history.replaceState(null, '', '#/projects/changelens');

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    expect(screen.getByText('Proyecto 02 de 03')).toBeInTheDocument();
    expect(screen.getByText('Arquitectura')).toBeInTheDocument();
    expect(screen.getByText('Repositorio no publicado')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Repositorio/i })).not.toBeInTheDocument();
  });

  it('shows only real academic and verified credential records', () => {
    render(<AcademyApp />);

    expect(screen.getByRole('heading', { name: 'Grado en Ingeniería Informática' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Introducción a la IA generativa' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver credencial' })).toHaveAttribute(
      'href',
      expect.stringContaining('skills.google'),
    );
    expect(screen.queryByText(/próximamente/i)).not.toBeInTheDocument();
  });

  it('uses direct secure contact links without a backend form', () => {
    render(<ContactApp />);

    expect(screen.getByRole('link', { name: 'Enviar un correo' })).toHaveAttribute(
      'href',
      'mailto:jmdcore.dev@gmail.com',
    );
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/jmdcore/',
    );
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });
});
