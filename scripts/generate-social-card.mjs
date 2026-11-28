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
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(pathToFileURL(path.join(publicDirectory, 'jmdcore-social-card.svg')).href);
  await page.screenshot({
    path: path.join(publicDirectory, 'jmdcore-social-card.png'),
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });

  const iconPage = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await iconPage.goto(pathToFileURL(path.join(publicDirectory, 'apple-touch-icon.svg')).href);
  await iconPage.screenshot({
    path: path.join(publicDirectory, 'apple-touch-icon.png'),
    clip: { x: 0, y: 0, width: 180, height: 180 },
  });
} finally {
  await browser.close();
}
