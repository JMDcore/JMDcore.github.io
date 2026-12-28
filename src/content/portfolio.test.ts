import { describe, expect, it } from 'vitest';
import { portfolioContent } from './portfolio';

describe('portfolioContent', () => {
  it('keeps the verified Spanish portfolio identity and project catalog', () => {
    expect(portfolioContent.locale).toBe('es');
    expect(portfolioContent.projects.map(({ id }) => id)).toEqual([
      'edgeos-studio',
      'shift',
      'spoofscope',
      'hookshield',
      'clientflow',
      'changelens',
      'own-installer',
    ]);
    expect(new Set(portfolioContent.projects.map(({ id }) => id)).size).toBe(7);
    expect(portfolioContent.projects[1]).toMatchObject({
      id: 'shift', demoUrl: '/shift/', caseStudyUrl: '/shift/#caso',
    });
    expect(portfolioContent.projects[1]).not.toHaveProperty('repositoryUrl');
    expect(portfolioContent.cv.projects[1].url).toBe('https://jmdcore.com/shift/');
    expect(portfolioContent.projects.filter(({ id }) => id !== 'shift').every(({ repositoryUrl }) =>
      repositoryUrl?.startsWith('https://github.com/JMDcore/'),
    )).toBe(true);
    expect(portfolioContent.projects[0]).toMatchObject({
      id: 'edgeos-studio',
      repositoryUrl: 'https://github.com/JMDcore/esp32-edgeos-studio',
      demoUrl: '/edgeos/',
    });
    expect(portfolioContent.projects.find(({ id }) => id === 'own-installer')?.repositoryUrl)
      .toBe('https://github.com/JMDcore/Own-Installer');
    expect(portfolioContent.contact.email).toMatch(/@/);
  });

  it('defines the agreed web profile without document download state', () => {
    const cv = portfolioContent.cv as unknown as Record<string, unknown>;

    expect(cv).toMatchObject({
      title: 'Desarrollo de software · IA aplicada · Automatización',
      location: 'Tenerife, Islas Canarias',
    });
    expect(portfolioContent.cv.projects[0]).toMatchObject({
      id: portfolioContent.projects[0].id,
      label: 'Proyecto principal · ESP32',
      featured: true,
    });
    expect(cv).not.toHaveProperty('available');
    expect(cv).not.toHaveProperty('downloadUrl');
    expect(cv).not.toHaveProperty('experience');
    expect(cv).not.toHaveProperty('languages');
    expect((cv.projects as Array<{ name: string }>).map(({ name }) => name)).toEqual([
      'EdgeOS Studio',
      'Shift',
      'SpoofScope',
      'HookShield',
      'ClientFlow',
      'ChangeLens',
      'Own-Installer',
    ]);
  });

  it('publishes a concise factual profile without promotional copy', () => {
    expect(portfolioContent.profile.role).toBe(
      'Ingeniería Informática · IA aplicada · Automatización',
    );
    expect(portfolioContent.profile.headline).toBe(
      'Software, automatización e IA aplicada.',
    );
    expect(portfolioContent.profile.summary).toBe(
      'Desarrollo de productos y herramientas con software, IA y automatización.',
    );
    expect(portfolioContent.profile.currentStatus).toBe(
      'Fase final del Grado en Ingeniería Informática.',
    );
    expect(portfolioContent.profile).not.toHaveProperty('quote');
    expect(portfolioContent.profile.focus).toEqual([
      'IA aplicada',
      'Automatización',
      'Producto digital',
      'Infraestructura y self-hosting',
      'Pruebas y calidad',
    ]);
  });

  it('publishes the real Google Skills credentials with their official presentation data', () => {
    expect(portfolioContent.credentials).toHaveLength(2);
    expect(portfolioContent.credentials[0]).toMatchObject({
      id: 'google-generative-ai-intro',
      description:
        'Fundamentos de inteligencia artificial generativa, modelos y aplicaciones prácticas.',
      completedAt: '14 jul 2026',
      imageAlt: 'Distintivo de Introducción a la IA generativa de Google Skills',
    });
    expect(portfolioContent.credentials[0].image).toMatch(
      /google-generative-ai-intro\.png$/,
    );
    expect(portfolioContent.credentials[0].verificationUrl).toContain('skills.google');

    expect(portfolioContent.credentials[1]).toMatchObject({
      id: 'google-large-language-models',
      title: 'Introduction to Large Language Models',
      issuer: 'Google Skills',
      area: 'Modelos de lenguaje',
      status: 'Verificada',
      completedAt: '30 nov 2026',
      imageAlt: 'Distintivo de Introduction to Large Language Models de Google Skills',
      verificationUrl:
        'https://www.skills.google/public_profiles/7896d425-4780-4117-afa5-4f4d4fb59654/badges/30030278',
    });
    expect(portfolioContent.credentials[1].image).toMatch(
      /google-large-language-models\.png$/,
    );
  });

  it('connects every real project and credential to one verified trajectory milestone', () => {
    const projectEntries = portfolioContent.timeline.filter(({ kind }) => kind === 'project');
    const projectIds = portfolioContent.projects.map(({ id }) => id);

    expect(projectEntries.map(({ projectId }) => projectId)).toEqual(projectIds);
    expect(new Set(projectEntries.map(({ projectId }) => projectId)).size).toBe(projectIds.length);
    expect(projectEntries.every(({ evidence }) => evidence.length > 0)).toBe(true);

    for (const credential of portfolioContent.credentials) {
      expect(portfolioContent.timeline.find(({ id }) => id === credential.id)).toMatchObject({
        kind: 'credential',
        verificationUrl: credential.verificationUrl,
      });
    }
  });

  it('contains no blank required fields in public records', () => {
    for (const project of portfolioContent.projects) {
      expect(project.identity).not.toHaveProperty('description');
    }

    const projectFields = portfolioContent.projects.flatMap((project) => [
      project.id,
      project.name,
      project.category,
      project.summary,
      project.problem,
      project.solution,
      project.engineering,
      project.image,
      project.imageAlt,
      project.repositoryUrl ?? project.caseStudyUrl,
      project.identity.label,
      project.identity.frameLabel,
      ...project.identity.signals,
      ...project.evidence,
    ]);
    const credentialFields = portfolioContent.credentials.flatMap((credential) => [
      credential.id,
      credential.title,
      credential.issuer,
      credential.area,
      credential.status,
      credential.description,
      credential.completedAt,
      credential.image,
      credential.imageAlt,
      credential.verificationUrl,
    ]);
    const timelineFields = portfolioContent.timeline.flatMap((entry) => [
      entry.id,
      entry.date,
      entry.title,
      entry.description,
      entry.evidence,
    ]);

    expect([...projectFields, ...credentialFields, ...timelineFields]).not.toContain('');
  });
});
