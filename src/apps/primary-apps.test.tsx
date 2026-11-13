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

  it('presents the native editorial profile with verified public links', () => {
    render(<ProfileApp />);

    expect(screen.getByRole('img', { name: 'José Miguel Díaz' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'José Miguel Díaz' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'IA aplicada, automatización y software para convertir problemas en sistemas útiles.',
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Secciones del perfil' }),
    ).not.toBeInTheDocument();
    const professionalRecord = screen.getByRole('region', {
      name: 'Formación y especialización',
    });
    const focusAreas = screen.getByRole('region', { name: 'Áreas de enfoque' });
    const currentStatus = screen.getByRole('region', { name: 'Estado actual' });

    expect(focusAreas.compareDocumentPosition(professionalRecord)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(currentStatus.compareDocumentPosition(professionalRecord)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getByRole('list', { name: 'Áreas de especialización' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contactar' })).toHaveAttribute(
      'href',
      'mailto:jmdcore.dev@gmail.com',
    );
    expect(screen.getByText('IA aplicada al desarrollo de software')).toBeInTheDocument();
    expect(
      screen.getByText('Automatización de procesos y tareas repetitivas'),
    ).toBeInTheDocument();
    expect(screen.getByText('Desarrollo de productos digitales completos')).toBeInTheDocument();
    expect(
      screen.getByText('Infraestructura, despliegue y herramientas self-hosted'),
    ).toBeInTheDocument();
    expect(screen.getByText('Calidad, pruebas y mejora continua')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/JMDcore',
    );
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/jmdcore/',
    );
    expect(screen.getByRole('link', { name: 'Correo' })).toHaveAttribute(
      'href',
      'mailto:jmdcore.dev@gmail.com',
    );
    expect(screen.queryByText('3 proyectos')).not.toBeInTheDocument();
    expect(screen.queryByText('4 capacidades')).not.toBeInTheDocument();
    expect(screen.queryByText('1 credencial verificada')).not.toBeInTheDocument();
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
