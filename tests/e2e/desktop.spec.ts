import { expect, test, type Page } from '@playwright/test';

async function skipBoot(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem('jmdcore-os:boot-seen', 'true'));
}

test.use({ viewport: { width: 1440, height: 900 } });

test('boots into a living desktop with Perfil visible', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('Iniciando JMDCore OS')).toBeVisible();
  await expect(page.getByText('Iniciando JMDCore OS')).toBeHidden();
  await expect(page.getByRole('dialog', { name: 'Perfil' })).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Proyectos' })).toBeVisible();
  await expect(page.getByRole('toolbar', { name: 'Aplicaciones' })).toBeVisible();
});

test('moves, minimizes and restores a real window', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const profile = page.getByRole('dialog', { name: 'Perfil' });
  const wrapper = profile.locator('..');
  const before = await wrapper.getAttribute('style');
  const titlebar = profile.locator('.window-frame__titlebar');
  const box = await titlebar.boundingBox();
  if (!box) throw new Error('Perfil titlebar is not measurable');

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 80, box.y + box.height / 2 + 35, { steps: 6 });
  await page.mouse.up();
  await expect(wrapper).not.toHaveAttribute('style', before ?? '');

  await page.getByRole('button', { name: 'Minimizar Perfil' }).click();
  await expect(profile).toBeHidden();
  await page.getByRole('button', { name: 'Abrir Perfil' }).click();
  await expect(profile).toBeVisible();
});

test('Genie funnels Perfil into its Dock icon and unfolds it again', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const profile = page.getByRole('dialog', { name: 'Perfil' });
  const profileDockIcon = page.locator('[data-dock-app="profile"]');

  await page.getByRole('button', { name: 'Minimizar Perfil' }).click();
  await expect(profile).toHaveAttribute('data-window-transition', 'minimize');
  await expect(profile).toHaveCSS('pointer-events', 'none');
  await expect(profile).toBeVisible();
  const outgoingHitTest = await profile.evaluate((element) => {
    const animation = element.getAnimations()[0];
    animation?.pause();
    if (animation) animation.currentTime = 180;
    const wrapper = element.parentElement!;
    const rect = wrapper.getBoundingClientRect();
    const points = [
      [rect.left + rect.width / 2, rect.top + rect.height / 2],
      [rect.right - 2, rect.top + rect.height / 2],
    ];
    const blocked = points.map(([x, y]) => wrapper.contains(document.elementFromPoint(x, y)));
    animation?.play();
    return blocked;
  });
  expect(outgoingHitTest).toEqual([false, false]);
  await expect(profile).toBeHidden({ timeout: 2_000 });

  await profileDockIcon.click();
  await expect(profile).toBeVisible();
  await expect(profile).toHaveAttribute('data-window-transition', 'restore');
  await expect(profile).toHaveCSS('pointer-events', 'none');
  const restoreAlignment = await profile.evaluate((element) => {
    const animation = element.getAnimations()[0];
    animation?.pause();
    if (animation) animation.currentTime = 0;
    const frame = element.getBoundingClientRect();
    const dock = document.querySelector<HTMLElement>('[data-dock-app="profile"]')!.getBoundingClientRect();
    const result = {
      x: frame.left + frame.width / 2 - (dock.left + dock.width / 2),
      y: frame.top + frame.height / 2 - (dock.top + dock.height / 2),
    };
    animation?.play();
    return result;
  });
  expect(Math.abs(restoreAlignment.x)).toBeLessThan(3);
  expect(Math.abs(restoreAlignment.y)).toBeLessThan(3);
  await expect(profile).not.toHaveAttribute('data-window-transition', 'restore', { timeout: 2_000 });
});

test('Genie yields to a newer Dock activation', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const profile = page.getByRole('dialog', { name: 'Perfil' });

  await page.getByRole('button', { name: 'Minimizar Perfil' }).click();
  await expect(profile).toHaveAttribute('data-window-transition', 'minimize');
  await page.locator('[data-dock-app="profile"]').click();
  await page.waitForTimeout(650);

  await expect(profile).toBeVisible();
  await expect(page).toHaveURL(/#\/app\/profile$/);
});

test('uses the desktop menus to control the active workspace', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');

  const profile = page.getByRole('dialog', { name: 'Perfil' });
  const profileBox = await profile.boundingBox();
  expect(profileBox?.width).toBeGreaterThan(930);
  expect(profileBox?.height).toBeGreaterThan(620);

  await page.getByRole('button', { name: 'Ventana' }).click();
  await page.getByRole('menu', { name: 'Ventana' }).getByRole('menuitem', { name: 'Minimizar Perfil' }).click();
  await expect(profile).toBeHidden();

  await page.getByRole('button', { name: 'Archivo' }).click();
  await page.getByRole('menu', { name: 'Archivo' }).getByRole('menuitem', { name: 'Restablecer escritorio' }).click();
  await expect(profile).toBeVisible();

  await page.getByRole('button', { name: 'Ayuda' }).click();
  await page.getByRole('menu', { name: 'Ayuda' }).getByRole('menuitem', { name: 'Abrir Contacto' }).click();
  await expect(page.getByRole('dialog', { name: 'Contacto' })).toBeVisible();
});

test('navigates through Mission Control, Spotlight and Terminal', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');

  await page.getByRole('button', { name: 'Minimizar Perfil' }).click();
  await page.getByRole('button', { name: 'Mostrar Mission Control' }).first().click();
  await expect(page.getByRole('dialog', { name: 'Mission Control' })).toBeVisible();
  await page.getByRole('button', { name: 'Restaurar Perfil' }).click();
  await expect(page.getByRole('dialog', { name: 'Perfil' })).toBeVisible();

  await page.keyboard.press('Control+K');
  await expect(page.getByRole('dialog', { name: 'Spotlight' })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Buscar en el portfolio' }).fill('ClientFlow');
  await page.getByRole('option', { name: 'Abrir ClientFlow' }).click();
  await expect(page).toHaveURL(/#\/projects\/clientflow$/);
  await expect(page.getByRole('heading', { name: 'ClientFlow' })).toBeVisible();

  await page.getByRole('button', { name: 'Abrir Terminal' }).click();
  const terminal = page.getByRole('dialog', { name: 'Terminal' });
  await terminal.getByRole('textbox', { name: 'Comando' }).fill('help');
  await terminal.getByRole('textbox', { name: 'Comando' }).press('Enter');
  await expect(terminal.getByText('Comandos disponibles:')).toBeVisible();
});

test('opens ClientFlow directly from a shareable route', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/projects/clientflow');

  await expect(page.getByRole('dialog', { name: 'Proyectos' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ClientFlow' })).toBeVisible();
  await expect(page).toHaveURL(/#\/projects\/clientflow$/);
});

test('guides a visitor through real desktop apps and returns control', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');

  const trigger = page.getByRole('button', { name: 'Descubrir JMDCore' });
  await trigger.click();
  const tour = page.getByRole('dialog', { name: 'Descubrir JMDCore' });
  await expect(tour).toBeVisible();

  await tour.getByRole('button', { name: 'Siguiente' }).click();
  await tour.getByRole('button', { name: 'Siguiente' }).click();
  await expect(page).toHaveURL(/#\/projects\/clientflow$/);
  await expect(page.getByRole('dialog', { name: 'Proyectos' })).toBeAttached();

  await tour.getByRole('button', { name: 'Cerrar visita' }).click();
  await expect(tour).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.getByRole('dialog', { name: 'Proyectos' })).toBeVisible();
});

test('rejects prototype route keys without crashing the shell', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/app/constructor');

  await expect(page.getByRole('dialog', { name: 'Perfil' })).toBeVisible();
  await expect(page).toHaveURL(/#\/app\/constructor$/);
});

test('reapplies reduced-motion settings after reload', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/app/settings');
  const settings = page.getByRole('dialog', { name: 'Ajustes' });
  await settings.getByRole('checkbox', { name: 'Reducir movimiento' }).check();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');

  await page.reload();

  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
});
