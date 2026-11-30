import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDirectory, '..');
const publicDirectory = path.join(root, 'public');

await mkdir(publicDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });

try {
  async function renderSvg(source, output, width, height) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(pathToFileURL(path.join(publicDirectory, source)).href);
    await page.locator('svg').evaluate((svg, dimensions) => {
      svg.setAttribute('width', String(dimensions.width));
      svg.setAttribute('height', String(dimensions.height));
      svg.style.display = 'block';
    }, { width, height });
    await page.screenshot({
      path: path.join(publicDirectory, output),
      clip: { x: 0, y: 0, width, height },
    });
    await page.close();
  }

  await renderSvg('jmdcore-social-card.svg', 'jmdcore-social-card.png', 1200, 630);
  await renderSvg('apple-touch-icon.svg', 'apple-touch-icon.png', 180, 180);
  await renderSvg('apple-touch-icon.svg', 'app-icon-192.png', 192, 192);
  await renderSvg('apple-touch-icon.svg', 'app-icon-512.png', 512, 512);
} finally {
  await browser.close();
}
