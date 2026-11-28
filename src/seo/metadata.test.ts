import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();
const publicPath = (...parts: string[]) => path.join(root, 'public', ...parts);

describe('production metadata', () => {
  it('describes jmdcore.com to browsers, search engines and social crawlers', async () => {
    const html = await readFile(path.join(root, 'index.html'), 'utf8');
    const document = new DOMParser().parseFromString(html, 'text/html');

    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://jmdcore.com/',
    );
    expect(document.querySelector('link[rel="icon"]')?.getAttribute('href')).toBe('/favicon.svg');
    expect(document.querySelector('link[rel="apple-touch-icon"]')?.getAttribute('href')).toBe(
      '/apple-touch-icon.png',
    );
    expect(document.querySelector('link[rel="manifest"]')?.getAttribute('href')).toBe(
      '/site.webmanifest',
    );

    const expectedMeta: Record<string, string> = {
      'og:type': 'website',
      'og:locale': 'es_ES',
      'og:url': 'https://jmdcore.com/',
      'og:title': 'JMDCore OS · José Miguel Díaz',
      'og:image': 'https://jmdcore.com/jmdcore-social-card.png',
      'og:image:width': '1200',
      'og:image:height': '630',
      'twitter:card': 'summary_large_image',
      'twitter:image': 'https://jmdcore.com/jmdcore-social-card.png',
    };

    for (const [key, value] of Object.entries(expectedMeta)) {
      const selector = key.startsWith('og:')
        ? `meta[property="${key}"]`
        : `meta[name="${key}"]`;
      expect(document.querySelector(selector)?.getAttribute('content'), key).toBe(value);
    }

    const structuredData = document.querySelector('script[type="application/ld+json"]')?.textContent;
    expect(structuredData).toBeTruthy();
    expect(JSON.parse(structuredData ?? '{}')).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'José Miguel Díaz',
      url: 'https://jmdcore.com/',
    });
  });

  it('ships crawl files, install identity and a 1200 by 630 social image', async () => {
    const [robots, sitemap, manifest, socialImage, touchIcon] = await Promise.all([
      readFile(publicPath('robots.txt'), 'utf8'),
      readFile(publicPath('sitemap.xml'), 'utf8'),
      readFile(publicPath('site.webmanifest'), 'utf8'),
      readFile(publicPath('jmdcore-social-card.png')),
      readFile(publicPath('apple-touch-icon.png')),
    ]);

    expect(robots).toContain('Sitemap: https://jmdcore.com/sitemap.xml');
    expect(sitemap).toContain('<loc>https://jmdcore.com/</loc>');
    expect(JSON.parse(manifest)).toMatchObject({
      name: 'JMDCore OS',
      lang: 'es',
      start_url: '/',
    });
    expect(socialImage.subarray(1, 4).toString('ascii')).toBe('PNG');
    expect(socialImage.readUInt32BE(16)).toBe(1200);
    expect(socialImage.readUInt32BE(20)).toBe(630);
    expect(touchIcon.subarray(1, 4).toString('ascii')).toBe('PNG');
    expect(touchIcon.readUInt32BE(16)).toBe(180);
    expect(touchIcon.readUInt32BE(20)).toBe(180);

    await expect(readFile(publicPath('favicon.svg'), 'utf8')).resolves.toContain('<svg');
    await expect(readFile(publicPath('apple-touch-icon.svg'), 'utf8')).resolves.toContain('<svg');
  });
});
