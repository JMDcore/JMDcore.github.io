import { describe, expect, it } from 'vitest';
import { academyCredentials } from './credentials';

describe('academy credential catalog', () => {
  it('contains unique, publicly verifiable records ready for the Academy UI', () => {
    expect(academyCredentials.length).toBeGreaterThan(0);
    expect(new Set(academyCredentials.map(({ id }) => id)).size).toBe(academyCredentials.length);

    for (const credential of academyCredentials) {
      expect(credential.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(credential.status).toBe('Verificada');
      expect(credential.verificationUrl).toMatch(/^https:\/\//);
      expect(credential.completedAt).toMatch(/\b\d{4}\b/);
      expect(credential.description.trim().length).toBeGreaterThan(24);
      expect(credential.imageAlt.trim().length).toBeGreaterThan(12);
      expect(credential.image).toMatch(/\.(?:png|jpe?g|webp|svg)(?:\?|$)/i);
    }
  });
});
