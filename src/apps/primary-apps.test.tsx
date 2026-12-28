import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PortfolioRouter } from '../routing/PortfolioRouter';
import { AcademyApp } from './academy/AcademyApp';
import { ContactApp } from './contact/ContactApp';
import { ProfileApp } from './profile/ProfileApp';
import { ProjectsApp } from './projects/ProjectsApp';
import { useWindowStore } from '../window-manager/store';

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
        name: 'Software, automatización e IA aplicada.',
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Secciones del perfil' }),
    ).not.toBeInTheDocument();
    const professionalRecord = screen.getByRole('region', {
      name: 'Formación',
    });
    const focusAreas = screen.getByRole('region', { name: 'Especialización' });

    expect(focusAreas.compareDocumentPosition(professionalRecord)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.queryByRole('region', { name: 'Actualmente' })).not.toBeInTheDocument();
    expect(screen.queryByText('Fase final del Grado en Ingeniería Informática.')).not.toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Áreas de especialización' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contactar' })).toHaveAttribute(
      'href',
      'mailto:jmdcore.dev@gmail.com',
    );
    expect(screen.getByText('IA aplicada')).toBeInTheDocument();
    expect(screen.getByText('Automatización')).toBeInTheDocument();
    expect(screen.getByText('Producto digital')).toBeInTheDocument();
    expect(screen.getByText('Infraestructura y self-hosting')).toBeInTheDocument();
    expect(screen.getByText('Pruebas y calidad')).toBeInTheDocument();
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
    expect(screen.getByText('Tenerife, Islas Canarias')).toBeInTheDocument();
    expect(screen.queryByText(/Entender qué merece la pena construir/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Disponible para oportunidades/)).not.toBeInTheDocument();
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
    expect(
      screen.getByRole('img', { name: 'Pipeline comercial de ClientFlow' }),
    ).toBeInTheDocument();
    const technologyHeading = screen.getByRole('heading', { name: 'Tecnologías utilizadas' });
    const implementationHeading = screen.getByRole('heading', {
      name: 'Características comprobadas',
    });
    expect(technologyHeading.compareDocumentPosition(implementationHeading)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getByRole('list', { name: 'Tecnologías de ClientFlow' })).toBeInTheDocument();
  });

  it('isolates project selection from the surrounding window pointer handler', () => {
    window.history.replaceState(null, '', '#/projects/clientflow');
    const surroundingPointerHandler = vi.fn();

    render(
      <div onMouseDown={surroundingPointerHandler}>
        <PortfolioRouter>
          <ProjectsApp />
        </PortfolioRouter>
      </div>,
    );

    const spoofScope = screen.getByRole('button', { name: /SpoofScope/ });
    fireEvent.mouseDown(spoofScope);

    expect(surroundingPointerHandler).not.toHaveBeenCalled();
    fireEvent.click(spoofScope);
    expect(window.location.hash).toBe('#/projects/spoofscope');
  });

  it('keeps the Projects window focused when selecting a different project', () => {
    act(() => {
      useWindowStore.getState().dispatch({ type: 'focus', windowId: 'window-profile' });
    });
    render(<ProjectsApp />);

    fireEvent.click(screen.getByRole('button', { name: /ClientFlow/ }));

    expect(useWindowStore.getState().focusedWindowId).toBe('window-projects');
  });

  it('opens Shift in second position and preserves the chosen relief in its public demo link', () => {
    window.history.replaceState(null, '', '#/projects/shift');

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    expect(screen.getByText('Proyecto 02 de 07')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Proyectos' })).toBeInTheDocument();
    expect(screen.getByText('Demo · Código privado')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Shift' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /repositorio/i })).not.toBeInTheDocument();
    const demo = screen.getByRole('link', { name: 'Probar demo' });
    expect(demo).toHaveAttribute('href', '/shift/');
    fireEvent.click(screen.getByRole('button', { name: /Ana Pérez/ }));
    expect(demo).toHaveAttribute('href', '/shift/#ana');
    expect(screen.getByText('Dos noches seguidas')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Caso de estudio' })).toHaveAttribute('href', '/shift/#caso');
    fireEvent.click(screen.getByRole('button', { name: /Saúl Díaz/ }));
    expect(demo).toHaveAttribute('href', '/shift/');
  });

  it('opens EdgeOS Studio by default with its simulator and source', () => {
    window.history.replaceState(null, '', '#/app/projects');
    render(<PortfolioRouter><ProjectsApp /></PortfolioRouter>);
    expect(screen.getByText('Proyecto 01 de 07')).toBeInTheDocument();
    expect(screen.getByText('Proyecto principal')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'EdgeOS Studio' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Probar simulador' })).toHaveAttribute('href', '/edgeos/');
    expect(screen.getByRole('link', { name: /Abrir repositorio/i })).toHaveAttribute(
      'href',
      'https://github.com/JMDcore/esp32-edgeos-studio',
    );
  });

  it('presents SpoofScope with a dedicated product showcase', () => {
    window.history.replaceState(null, '', '#/projects/spoofscope');

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    const showcase = screen.getByRole('region', {
      name: 'Presentación destacada de SpoofScope',
    });
    expect(
      within(showcase).getByRole('img', { name: 'Centro de operaciones defensivas de SpoofScope' }),
    ).toBeInTheDocument();
    expect(
      within(showcase).getByRole('list', { name: 'Capacidades destacadas de SpoofScope' }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/proyecto principal/i)).not.toBeInTheDocument();
    expect(screen.getByText('Proyecto 03 de 07')).toBeInTheDocument();
    expect(within(showcase).getByText('Inteligencia de dominio')).toBeInTheDocument();
    expect(within(showcase).queryByText('Operaciones de inteligencia de dominio')).not.toBeInTheDocument();
  });

  it('presents ClientFlow with a dedicated product showcase', () => {
    window.history.replaceState(null, '', '#/projects/clientflow');

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    const showcase = screen.getByRole('region', {
      name: 'Presentación destacada de ClientFlow',
    });
    expect(
      within(showcase).getByRole('img', { name: 'Pipeline comercial de ClientFlow' }),
    ).toBeInTheDocument();
    expect(
      within(showcase).getByRole('list', { name: 'Capacidades destacadas de ClientFlow' }),
    ).toBeInTheDocument();
    expect(within(showcase).getByText('CRM y pipeline comercial')).toBeInTheDocument();
    expect(within(showcase).queryByText('Pipeline comercial operativo')).not.toBeInTheDocument();
  });

  it.each([
    ['hookshield', 'HookShield', 'Inspector de entregas de HookShield', 'Inspección de entregas'],
    ['changelens', 'ChangeLens', 'Comparación de cambios detectados por ChangeLens', 'Cambios detectados'],
    ['own-installer', 'Own-Installer', 'Editor de recetas de Own-Installer', 'Constructor de instaladores'],
    ['edgeos-studio', 'EdgeOS Studio', 'Señales del sensor y de la salida de Estación de nivel en EdgeOS Studio', 'Estación de nivel'],
  ])('presents %s with a dedicated product showcase', (projectId, projectName, imageName, showcaseTitle) => {
    window.history.replaceState(null, '', `#/projects/${projectId}`);

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    const showcase = screen.getByRole('region', {
      name: `Presentación destacada de ${projectName}`,
    });
    expect(within(showcase).getByRole('img', { name: imageName })).toBeInTheDocument();
    expect(
      within(showcase).getByRole('list', {
        name: `Capacidades destacadas de ${projectName}`,
      }),
    ).toBeInTheDocument();
    expect(within(showcase).getByText(showcaseTitle)).toBeInTheDocument();
  });

  it('leads with EdgeOS Studio followed by Shift and retains the relative order of the other projects', () => {
    window.history.replaceState(null, '', '#/projects/hookshield');

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    const projectList = screen.getByRole('complementary', { name: 'Lista de proyectos' });
    expect(within(projectList).getAllByRole('button').map((button) => button.textContent)).toEqual([
      expect.stringContaining('EdgeOS Studio'),
      expect.stringContaining('Shift'),
      expect.stringContaining('SpoofScope'),
      expect.stringContaining('HookShield'),
      expect.stringContaining('ClientFlow'),
      expect.stringContaining('ChangeLens'),
      expect.stringContaining('Own-Installer'),
    ]);
    expect(screen.getByText('Proyecto 04 de 07')).toBeInTheDocument();
  });

  it('links every public project case study to its real repository', () => {
    window.history.replaceState(null, '', '#/projects/changelens');

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    expect(screen.getByText('Proyecto 06 de 07')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ingeniería' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Abrir repositorio/i })).toHaveAttribute(
      'href',
      'https://github.com/JMDcore/JMD-ChangeLens',
    );
  });

  it.each([
    ['spoofscope', 'SpoofScope', 'DOMINIOS Y SUPLANTACIÓN'],
    ['clientflow', 'ClientFlow', 'CRM Y PIPELINE'],
    ['changelens', 'ChangeLens', 'CAMBIOS WEB'],
    ['hookshield', 'HookShield', 'SEGURIDAD DE WEBHOOKS'],
    ['own-installer', 'Own-Installer', 'RECETAS Y SETUP.EXE'],
    ['edgeos-studio', 'EdgeOS Studio', 'SIMULADOR PARA ESP32'],
  ])('gives %s a product-specific visual identity', (projectId, projectName, identity) => {
    window.history.replaceState(null, '', `#/projects/${projectId}`);

    render(
      <PortfolioRouter>
        <ProjectsApp />
      </PortfolioRouter>,
    );

    expect(screen.getByRole('heading', { name: projectName })).toBeInTheDocument();
    expect(screen.getByText(identity)).toBeInTheDocument();
  });

  it('opens as a credential-only gallery without repeating academic profile content', () => {
    render(<AcademyApp />);

    expect(screen.queryByText('Una colección que sigue creciendo.')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Grado en Ingeniería Informática' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Credenciales verificadas' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Introducción a la IA generativa' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Abrir verificación' })).toHaveAttribute(
      'href',
      expect.stringContaining('skills.google'),
    );
    expect(screen.queryByText(/próximamente/i)).not.toBeInTheDocument();
  });

  it('uses the official credential badge as a verification link', () => {
    render(<AcademyApp />);

    const badge = screen.getByRole('img', {
      name: 'Distintivo de Introducción a la IA generativa de Google Skills',
    });
    expect(badge.closest('a')).toHaveAccessibleName(
      'Verificar Introducción a la IA generativa',
    );
    expect(badge.closest('a')).toHaveAttribute('href', expect.stringContaining('skills.google'));
  });

  it('shows the selected credential as compact editorial detail', () => {
    render(<AcademyApp />);

    const detail = screen.getByRole('group', {
      name: 'Detalle de la credencial seleccionada',
    });
    expect(
      within(detail).getByText(
        'Fundamentos de inteligencia artificial generativa, modelos y aplicaciones prácticas.',
      ),
    ).toBeInTheDocument();
    expect(within(detail).getByText('14 jul 2026')).toBeInTheDocument();
    expect(within(detail).getByText('Google Skills')).toBeInTheDocument();
  });

  it('navigates between the verified credentials in the carousel', () => {
    render(<AcademyApp />);

    expect(
      screen.getByRole('region', { name: 'Colección de credenciales' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Credencial anterior' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Credencial siguiente' }));

    expect(
      screen.getByRole('heading', { name: 'Introduction to Large Language Models' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Abrir verificación' })).toHaveAttribute(
      'href',
      'https://www.skills.google/public_profiles/7896d425-4780-4117-afa5-4f4d4fb59654/badges/30030278',
    );
  });

  it('uses direct secure contact links without a backend form', () => {
    render(<ContactApp />);

    expect(screen.getByRole('heading', { name: 'Contacto' })).toBeInTheDocument();
    expect(screen.queryByText(/Construir algo útil/)).not.toBeInTheDocument();
    expect(screen.queryByText('Fase final del Grado en Ingeniería Informática.')).not.toBeInTheDocument();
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
