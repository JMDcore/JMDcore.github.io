import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function skipBoot(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem('jmdcore-os:boot-seen', 'true'));
}

async function expectNoAxeViolations(page: Page, include?: string) {
  let builder = new AxeBuilder({ page });
  if (include) builder = builder.include(include);
  const results = await builder.analyze();
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
}

test.use({ viewport: { width: 1440, height: 900 } });

test('home, primary apps, Spotlight and Terminal have no detectable axe violations', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');

  await expectNoAxeViolations(page, '[data-window-id="window-profile"]');
  await expectNoAxeViolations(page, '[data-window-id="window-projects"]');

  await page.keyboard.press('Control+K');
  await expectNoAxeViolations(page, '.spotlight');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: 'Mostrar Mission Control' }).first().click();
  await expectNoAxeViolations(page, '.mission-control');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: 'Abrir Terminal' }).click();
  await expectNoAxeViolations(page, '[data-window-id="window-terminal"]');
  await expectNoAxeViolations(page);
});

test('adaptive mobile home has a valid accessible page structure', async ({ page }) => {
  await skipBoot(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.getByRole('main', { name: 'Inicio JMDCore OS' })).toBeVisible();
  await expectNoAxeViolations(page);
});

test('native project explorer has no detectable axe violations', async ({ page }) => {
  await skipBoot(page);
  for (const projectId of ['shift', 'spoofscope', 'clientflow', 'changelens', 'hookshield', 'edgeos-studio']) {
    await page.goto(`/#/projects/${projectId}`);
    await expect(page.getByRole('dialog', { name: 'Proyectos' })).toBeVisible();
    await expectNoAxeViolations(page, '[data-window-id="window-projects"]');
  }
});

test('desktop CV request widget has no detectable axe violations', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');

  await expect(page.getByRole('region', { name: 'Contacto y CV' })).toBeVisible();
  await expectNoAxeViolations(page, '.desktop-contact-widget');
});

test('keyboard navigation opens and closes Spotlight without trapping focus', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const trigger = page
    .getByRole('toolbar', { name: 'Barra de menú' })
    .getByRole('button', { name: 'Abrir Spotlight' });

  await page.keyboard.press('Tab');
  await page.keyboard.press('Control+K');
  await expect(page.getByRole('searchbox', { name: 'Buscar en el portfolio' })).toBeFocused();
  await page.keyboard.press('Escape');

  await expect(trigger).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).not.toHaveCount(0);
});

test('desktop menus support keyboard navigation and restore focus', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const fileMenuButton = page.getByRole('button', { name: 'Archivo' });

  await fileMenuButton.focus();
  await page.keyboard.press('ArrowDown');
  const fileMenu = page.getByRole('menu', { name: 'Archivo' });
  await expect(fileMenu).toBeVisible();
  await expect(fileMenu.getByRole('menuitem', { name: 'Abrir Spotlight' })).toBeFocused();
  await expectNoAxeViolations(page, '.desktop-menu__panel');

  await page.keyboard.press('Escape');
  await expect(fileMenu).toBeHidden();
  await expect(fileMenuButton).toBeFocused();
});

test('reduced motion skips boot and opaque fallback remains legible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    Object.defineProperty(CSS, 'supports', {
      configurable: true,
      value: (property: string) => property !== 'backdrop-filter',
    });
  });
  await page.goto('/');
  await page.evaluate(() => document.documentElement.classList.add('no-backdrop-filter'));

  await expect(page.getByText('Iniciando JMDCore OS')).toHaveCount(0);
  const profile = page.getByRole('dialog', { name: 'Perfil' });
  await expect(profile).toHaveClass(/glass-surface--opaque/);
  const background = await profile.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(background).not.toMatch(/rgba\([^)]*,\s*0(?:\.|\))/);
  expect(background).not.toContain('0.88');
  await expectNoAxeViolations(page, '[data-window-id="window-profile"]');
});

test('Genie is skipped when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const profile = page.locator('[data-window-id="window-profile"]');

  await page.getByRole('button', { name: 'Minimizar Perfil' }).click();

  await expect(profile).toBeHidden();
  await expect(profile).not.toHaveAttribute('data-window-transition');
  await expectNoAxeViolations(page);
});
