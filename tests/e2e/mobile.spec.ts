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
    page.getByRole('button', { name: /Software, automatización e IA aplicada/ }),
  ).toBeVisible();
  const profileSpotlight = page.getByRole('button', { name: /Software, automatización e IA aplicada/ });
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
  await expect(grid.getByRole('button')).toHaveCount(7);

  await grid.getByRole('button', { name: 'Abrir Perfil' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Perfil' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'José Miguel Díaz' })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al inicio' }).click();

  await page.getByRole('navigation', { name: 'Todas las aplicaciones' }).getByRole('button', { name: 'Abrir Proyectos' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Proyectos' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'EdgeOS Studio' })).toBeVisible();
});

test('keeps the credential library focused and contained on mobile', async ({ page }) => {
  await page.goto('/#/app/academy');

  const academy = page.getByRole('main', { name: 'Aplicación Academy' });
  const badge = academy.getByRole('link', { name: /Verificar Introducción a la IA generativa/ });
  await expect(academy.getByText('Una colección que sigue creciendo.')).toHaveCount(0);
  await expect(academy.getByRole('heading', { name: 'Grado en Ingeniería Informática' })).toHaveCount(0);
  await expect(academy.getByRole('region', { name: 'Colección de credenciales' })).toBeVisible();
  await expect(badge).toBeVisible();
  await expect(academy.getByRole('link', { name: 'Abrir verificación' })).toBeVisible();

  const badgeBox = await badge.boundingBox();
  if (!badgeBox) throw new Error('Credential badge is not measurable');

  expect(badgeBox.width).toBeGreaterThanOrEqual(120);
  expect(badgeBox.width).toBeLessThanOrEqual(144);
  expect(await academy.locator('.academy-app').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await academy.locator('.academy-app').evaluate((element) => element.clientWidth),
  );
});

test('keeps Finder destinations contained and usable on mobile', async ({ page }) => {
  await page.goto('/#/app/finder');

  const finder = page.getByRole('main', { name: 'Aplicación Finder' });
  const destinations = finder.getByRole('tree', { name: 'Contenido virtual' }).getByRole('treeitem');
  await expect(destinations).toHaveCount(5);
  await expect(finder.getByRole('treeitem', { name: /Proyectos · 7 proyectos verificados/ })).toBeVisible();

  expect(await finder.locator('.finder-app').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await finder.locator('.finder-app').evaluate((element) => element.clientWidth),
  );
});

test('shows professional contact channels on mobile', async ({ page }) => {
  await page.goto('/#/app/contact');

  const contact = page.getByRole('main', { name: 'Aplicación Contacto' });
  await expect(contact.getByRole('link', { name: 'Enviar un correo' })).toBeVisible();
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
  await expect(contact.getByRole('link', { name: 'GitHub' })).toBeVisible();
  expect(await contact.locator('.contact-app').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await contact.locator('.contact-app').evaluate((element) => element.clientWidth),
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

  await page.getByRole('button', { name: 'Visita guiada' }).click();
  const tour = page.getByRole('dialog', { name: 'Descubrir JMDCore' });
  await expect(tour).toBeVisible();
  await tour.getByRole('button', { name: 'Siguiente' }).click();
  await tour.getByRole('button', { name: 'Siguiente' }).click();
  await expect(page).toHaveURL(/#\/projects\/edgeos-studio$/);

  await tour.getByRole('button', { name: 'Cerrar visita' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Proyectos' })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al inicio' }).click();
  await expect(page.getByRole('navigation', { name: 'Todas las aplicaciones' })).toBeVisible();
});
