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

  await expect(page.getByRole('button', { name: /Investigar el problema/ })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Estado del sistema' })).toBeVisible();
  const grid = page.getByRole('navigation', { name: 'Todas las aplicaciones' });
  await expect(grid.getByRole('button')).toHaveCount(10);

  await grid.getByRole('button', { name: 'Abrir Perfil' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Perfil' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'José Miguel Díaz' })).toBeVisible();
  await page.getByRole('button', { name: 'Volver al inicio' }).click();

  await page.getByRole('navigation', { name: 'Todas las aplicaciones' }).getByRole('button', { name: 'Abrir Proyectos' }).click();
  await expect(page.getByRole('main', { name: 'Aplicación Proyectos' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ClientFlow' })).toBeVisible();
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
