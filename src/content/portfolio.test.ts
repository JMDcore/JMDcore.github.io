import { describe, expect, it } from 'vitest';
import { portfolioContent } from './portfolio';

describe('portfolioContent', () => {
  it('keeps the verified Spanish portfolio identity and project catalog', () => {
    expect(portfolioContent.locale).toBe('es');
    expect(portfolioContent.projects.map(({ id }) => id)).toEqual([
      'clientflow',
      'changelens',
      'hookshield',
    ]);
    expect(new Set(portfolioContent.projects.map(({ id }) => id)).size).toBe(3);
    expect(portfolioContent.contact.email).toMatch(/@/);
  });

  it('does not advertise a CV download before the real file exists', () => {
    expect(portfolioContent.cv.available).toBe(false);
    expect(portfolioContent.cv.downloadUrl).toBeUndefined();
  });

  it('contains no blank required fields in public records', () => {
    const projectFields = portfolioContent.projects.flatMap((project) => [
      project.id,
      project.name,
      project.category,
      project.summary,
      project.problem,
      project.solution,
    ]);
    const credentialFields = portfolioContent.credentials.flatMap((credential) => [
      credential.id,
      credential.title,
      credential.issuer,
      credential.area,
      credential.status,
      credential.verificationUrl,
    ]);
    const timelineFields = portfolioContent.timeline.flatMap((entry) => [
      entry.id,
      entry.date,
      entry.title,
      entry.description,
    ]);

    expect([...projectFields, ...credentialFields, ...timelineFields]).not.toContain('');
  });
});
