import { describe, expect, it } from 'vitest';
import { portfolioContent } from './portfolio';

describe('portfolioContent', () => {
  it('keeps the verified Spanish portfolio identity and project catalog', () => {
    expect(portfolioContent.locale).toBe('es');
    expect(portfolioContent.projects.map(({ id }) => id)).toEqual([
      'spoofscope',
      'hookshield',
      'clientflow',
      'changelens',
    ]);
    expect(new Set(portfolioContent.projects.map(({ id }) => id)).size).toBe(4);
    expect(portfolioContent.contact.email).toMatch(/@/);
  });

  it('defines the agreed web profile without document download state', () => {
    const cv = portfolioContent.cv as unknown as Record<string, unknown>;

    expect(cv).toMatchObject({
      title: 'Desarrollo de software · IA aplicada · Automatización',
      location: 'Tenerife, Islas Canarias',
    });
    expect(cv).not.toHaveProperty('available');
    expect(cv).not.toHaveProperty('downloadUrl');
    expect(cv).not.toHaveProperty('experience');
    expect(cv).not.toHaveProperty('languages');
    expect((cv.projects as Array<{ name: string }>).map(({ name }) => name)).toEqual([
      'SpoofScope',
      'HookShield',
      'ClientFlow',
      'ChangeLens',
    ]);
  });

  it('publishes the approved native-editorial profile narrative', () => {
    expect(portfolioContent.profile.role).toBe(
      'Ingeniería Informática · IA aplicada · Automatización',
    );
    expect(portfolioContent.profile.headline).toBe(
      'IA aplicada, automatización y software para convertir problemas en sistemas útiles.',
    );
    expect(portfolioContent.profile.summary).toBe(
      'Perfil orientado al desarrollo de productos y herramientas que combinan software, inteligencia artificial y automatización. El objetivo: reducir trabajo manual, conectar sistemas y transformar procesos complejos en soluciones claras, funcionales y comprobables.',
    );
    expect(portfolioContent.profile.currentStatus).toBe(
      'Fase final del Grado en Ingeniería Informática. Disponible para oportunidades junior, prácticas y colaboraciones relacionadas con desarrollo de software, IA aplicada y automatización.',
    );
    expect(portfolioContent.profile.focus).toEqual([
      'IA aplicada al desarrollo de software',
      'Automatización de procesos y tareas repetitivas',
      'Desarrollo de productos digitales completos',
      'Infraestructura, despliegue y herramientas self-hosted',
      'Calidad, pruebas y mejora continua',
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
      project.repositoryUrl,
      project.identity.label,
      project.identity.description,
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
