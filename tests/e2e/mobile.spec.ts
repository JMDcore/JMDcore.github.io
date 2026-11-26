import { expect, test, type Page } from '@playwright/test';

async function skipBoot(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem('jmdcore-os:boot-seen', 'true'));
}

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test.beforeEach(async ({ page }) => {
  await skipBoot(page);
});

test('uses the adaptive home and full-screen app views', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('img', { name: 'Fotografía de José Miguel Díaz' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'José Miguel Díaz' })).toBeVisible();
  await expect(page.getByText('Tenerife, Islas Canarias')).toBeVisible();
  await expect(
    page.getByRole('button', { name: /IA aplicada, automatización y software/ }),
  ).toBeVisible();
  const profileSpotlight = page.getByRole('button', { name: /IA aplicada, automatización y software/ });
  const systemStatus = page.getByRole('region', { name: 'Estado del sistema' });
  await expect(systemStatus).toBeVisible();
  const profileBox = await profileSpotlight.boundingBox();
  const systemBox = await systemStatus.boundingBox();
  expect(profileBox).not.toBeNull();
  expect(systemBox).not.toBeNull();
  expect(profileBox!.height).toBeGreaterThan(systemBox!.height + 60);
  expect(systemBox!.height).toBeLessThanOrEqual(82);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
  const grid = page.getByRole('navigation', { name: 'Todas las aplicaciones' });
  await expect(grid.getByRole('button')).toHaveCount(10);

  await grid.getByRole('button', { name: 'Abrir Perfil' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Perfil' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'José Miguel Díaz' })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al inicio' }).click();

  await page.getByRole('navigation', { name: 'Todas las aplicaciones' }).getByRole('button', { name: 'Abrir Proyectos' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Proyectos' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'SpoofScope' })).toBeVisible();
});

test('keeps the credential library focused and contained on mobile', async ({ page }) => {
  await page.goto('/#/app/academy');

  const academy = page.getByRole('main', { name: 'Aplicación Academy' });
  const badge = academy.getByRole('link', { name: /Verificar Introducción a la IA generativa/ });
  await expect(academy.getByRole('region', { name: 'Colección de credenciales' })).toBeVisible();
  await expect(badge).toBeVisible();
  await expect(academy.getByRole('link', { name: 'Abrir verificación' })).toBeVisible();

  const badgeBox = await badge.boundingBox();
  if (!badgeBox) throw new Error('Credential badge is not measurable');

  expect(badgeBox.width).toBeGreaterThanOrEqual(94);
  expect(badgeBox.width).toBeLessThanOrEqual(116);
  expect(await academy.locator('.academy-app').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await academy.locator('.academy-app').evaluate((element) => element.clientWidth),
  );
});

test('collapses the verified trajectory into a contained mobile activity stream', async ({ page }) => {
  await page.goto('/#/app/timeline');

  const timeline = page.getByRole('main', { name: 'Aplicación Timeline' });
  const summaryItems = timeline.getByRole('region', { name: 'Resumen de trayectoria' }).locator(':scope > div');
  await expect(timeline.getByRole('listitem')).toHaveCount(6);
  await expect(timeline.getByRole('button', { name: 'Explorar SpoofScope' })).toBeVisible();

  const boxes = await Promise.all([0, 1, 2].map((index) => summaryItems.nth(index).boundingBox()));
  if (boxes.some((box) => !box)) throw new Error('Trajectory summary is not measurable');

  expect(Math.max(...boxes.map((box) => box!.y)) - Math.min(...boxes.map((box) => box!.y))).toBeLessThan(3);
  expect(await timeline.locator('.timeline-app').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await timeline.locator('.timeline-app').evaluate((element) => element.clientWidth),
  );
});

test('reflows the professional CV experience into a readable mobile layout', async ({ page }) => {
  await page.goto('/#/app/cv');

  const cv = page.getByRole('main', { name: 'Aplicación CV' });
  const profile = cv.getByRole('article', { name: 'Perfil profesional de José Miguel Díaz' });
  await expect(profile).toBeVisible();
  await expect(profile.getByRole('heading', { name: 'Proyectos destacados' })).toBeVisible();
  await expect(profile.getByRole('navigation', { name: 'Contacto profesional' })).toBeVisible();
  await expect(profile.locator('.cv-web__content')).toHaveCSS('display', 'grid');
  expect(await cv.locator('.cv-web').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await cv.locator('.cv-web').evaluate((element) => element.clientWidth),
  );
});

test('keeps a direct project route across simulated rotation', async ({ page }) => {
  await page.goto('/#/projects/clientflow');
  await expect(page.getByRole('main', { name: 'Aplicación Proyectos' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ClientFlow' })).toBeVisible();

  await page.setViewportSize({ width: 740, height: 390 });

  await expect(page.getByRole('main', { name: 'Aplicación Proyectos' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ClientFlow' })).toBeVisible();
  await expect(page).toHaveURL(/#\/projects\/clientflow$/);
});

test('guides a mobile visitor and leaves normal navigation available', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Descubrir JMDCore' }).click();
  const tour = page.getByRole('dialog', { name: 'Descubrir JMDCore' });
  await expect(tour).toBeVisible();
  await tour.getByRole('button', { name: 'Siguiente' }).click();
  await tour.getByRole('button', { name: 'Siguiente' }).click();
  await expect(page).toHaveURL(/#\/projects\/spoofscope$/);

  await tour.getByRole('button', { name: 'Cerrar visita' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Proyectos' })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al inicio' }).click();
  await expect(page.getByRole('navigation', { name: 'Todas las aplicaciones' })).toBeVisible();
});
