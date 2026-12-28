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
  await expect(page.getByRole('dialog', { name: 'Academy' })).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Monitor del sistema' })).toHaveCount(0);
  await expect(page.getByRole('toolbar', { name: 'Aplicaciones' })).toBeVisible();
});

test('desktop stops animating after the entrance when left idle', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.getByRole('dialog', { name: 'Perfil' })).toBeVisible();
  await expect(page.getByText('Iniciando JMDCore OS')).toBeHidden();

  const activeAnimations = () => page.evaluate(() => document.getAnimations()
    .filter((animation) => animation.playState === 'running' || animation.pending)
    .map((animation) => animation instanceof CSSAnimation ? animation.animationName : animation.constructor.name)
  );
  await expect.poll(activeAnimations, { timeout: 4_000 }).toEqual([]);
});

test('stages the initial windows as a deliberate editorial composition', async ({ page }) => {
  await skipBoot(page);
  await page.setViewportSize({ width: 1920, height: 861 });
  await page.goto('/');

  const profile = page.getByRole('dialog', { name: 'Perfil' });
  const projects = page.getByRole('dialog', { name: 'Proyectos' });
  const academy = page.getByRole('dialog', { name: 'Academy' });
  await page.waitForTimeout(650);
  const [profileBox, projectsBox, academyBox] = await Promise.all([
    profile.evaluate((element) => element.parentElement?.getBoundingClientRect().toJSON()),
    projects.evaluate((element) => element.parentElement?.getBoundingClientRect().toJSON()),
    academy.evaluate((element) => element.parentElement?.getBoundingClientRect().toJSON()),
  ]);
  if (!profileBox || !projectsBox || !academyBox) {
    throw new Error('Initial desktop composition is not measurable');
  }

  expect(profileBox).toMatchObject({ x: 42, y: 52, width: 981, height: 710 });
  expect(projectsBox).toMatchObject({ x: 593, y: 182, width: 850, height: 648 });
  expect(academyBox).toMatchObject({ x: 764, y: 95, width: 1025, height: 670 });
  const academyContent = academy.locator('.window-frame__content');
  expect(await academyContent.evaluate((element) => element.scrollHeight)).toBeLessThanOrEqual(
    await academyContent.evaluate((element) => element.clientHeight),
  );
  await expect(profile).toHaveClass(/window-frame--active/);
  await expect(page.getByRole('dialog', { name: 'Monitor del sistema' })).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

test('opens Academy directly as a prominent credential gallery', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/app/academy');

  const academy = page.getByRole('dialog', { name: 'Academy' });
  await page.getByRole('button', { name: 'Maximizar Academy' }).click();
  await expect(academy).toHaveClass(/window-frame--maximized/);
  const viewportWidth = page.viewportSize()?.width ?? 1280;
  await expect.poll(async () => (await academy.boundingBox())?.width ?? 0).toBeGreaterThanOrEqual(
    viewportWidth - 26,
  );

  const vault = academy.locator('.credential-vault');
  const cover = academy.locator('.credential-cover[data-selected="true"]');
  const badge = academy.getByRole('link', { name: /Verificar Introducción a la IA generativa/ });
  await expect(cover).toBeVisible();
  await expect(badge).toBeVisible();
  await expect.poll(async () => (await badge.boundingBox())?.width ?? 0).toBeGreaterThanOrEqual(132);

  const [academyBox, vaultBox, coverBox, badgeBox] = await Promise.all([
    academy.boundingBox(),
    vault.boundingBox(),
    cover.boundingBox(),
    badge.boundingBox(),
  ]);
  if (!academyBox || !vaultBox || !coverBox || !badgeBox) {
    throw new Error('Credential gallery is not measurable');
  }

  expect(vaultBox.y - academyBox.y).toBeLessThan(130);
  expect(badgeBox.width).toBeLessThanOrEqual(156);
  expect(Math.abs((badgeBox.x + badgeBox.width / 2) - (coverBox.x + coverBox.width / 2))).toBeLessThan(3);
  expect(await academy.locator('.academy-app').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await academy.locator('.academy-app').evaluate((element) => element.clientWidth),
  );
});

test('uses the wheel for credentials without scrolling a compact Academy window', async ({ page }) => {
  await skipBoot(page);
  await page.setViewportSize({ width: 1000, height: 620 });
  await page.goto('/#/app/academy');

  const academy = page.getByRole('dialog', { name: 'Academy' });
  const content = academy.locator('.window-frame__content');
  const carousel = academy.getByRole('region', { name: 'Colección de credenciales' });
  const scrollState = await content.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
  }));
  expect(scrollState.scrollHeight).toBeGreaterThan(scrollState.clientHeight);

  if (await academy.locator('.credential-cover').count() === 1) {
    await expect(academy.getByRole('heading', { name: 'Credenciales verificadas' })).toBeVisible();
    await expect(academy.getByText('ACADEMY · ARCHIVO VERIFICADO')).toBeVisible();
    return;
  }

  await content.evaluate((element) => { element.scrollTop = 0; });
  const carouselBox = await carousel.boundingBox();
  if (!carouselBox) throw new Error('Credential carousel is not measurable');
  await page.mouse.move(
    carouselBox.x + carouselBox.width / 2,
    carouselBox.y + carouselBox.height / 2,
  );
  await page.mouse.wheel(0, 260);

  const detail = academy.getByRole('group', { name: 'Detalle de la credencial seleccionada' });
  await expect(
    detail.getByRole('heading', { name: 'Introduction to Large Language Models' }),
  ).toBeVisible();
  expect(await content.evaluate((element) => element.scrollTop)).toBe(0);
});

test('opens the current portfolio destinations from Finder', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/app/finder');

  const finder = page.getByRole('dialog', { name: 'Finder' });
  const destinations = finder.getByRole('tree', { name: 'Contenido virtual' }).getByRole('treeitem');
  await expect(destinations).toHaveCount(5);
  await expect(finder.getByRole('treeitem', { name: /Proyectos · 7 proyectos verificados/ })).toBeVisible();
  await expect(finder.getByRole('treeitem', { name: /Academy · \d+ credencial(?:es)? verificada(?:s)?/ })).toBeVisible();

  await finder.getByRole('treeitem', { name: /Contacto · Canales profesionales/ }).click();
  await expect(page).toHaveURL(/#\/app\/contact$/);
  await expect(page.getByRole('dialog', { name: 'Contacto' })).toBeVisible();
});

test('presents professional contact channels in a contained window', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/app/contact');

  const contact = page.getByRole('dialog', { name: 'Contacto' });
  await expect(contact.getByRole('link', { name: 'Enviar un correo' })).toHaveAttribute(
    'href',
    'mailto:jmdcore.dev@gmail.com',
  );
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/jmdcore/',
  );
  await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/JMDcore',
  );

  expect(
    await contact.evaluate((element) => Number.parseFloat(getComputedStyle(element).width)),
  ).toBeGreaterThanOrEqual(760);

  expect(await contact.locator('.contact-app').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await contact.locator('.contact-app').evaluate((element) => element.clientWidth),
  );

  const layout = await contact.evaluate((element) => {
    const heading = element.querySelector('h1')!.getBoundingClientRect();
    const actions = element.querySelector('.contact-app__actions')!.getBoundingClientRect();
    return { headingRight: heading.right, actionsLeft: actions.left };
  });
  expect(layout.headingRight).toBeLessThanOrEqual(layout.actionsLeft);
});

test('keeps the editorial profile inside a narrow restored window', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('jmdcore-os:boot-seen', 'true');
    localStorage.setItem('jmdcore-os:window-geometry', JSON.stringify({
      version: 2,
      geometry: {
        profile: { x: 12, y: 12, width: 480, height: 680 },
      },
    }));
  });
  await page.goto('/#/app/profile');

  const profile = page.getByRole('dialog', { name: 'Perfil' }).locator('.profile-app');
  await expect(profile.getByRole('heading', {
    name: 'Software, automatización e IA aplicada.',
  })).toBeVisible();
  expect(await profile.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(
    await profile.evaluate((element) => element.clientWidth),
  );
});

test('keeps the profile identity rail fixed while its content scrolls', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/app/profile');

  const profile = page.getByRole('dialog', { name: 'Perfil' });
  const sidebar = profile.locator('.profile-app__sidebar');
  const scroller = profile.locator('.window-frame__content');
  await expect.poll(() => profile.evaluate((element) => (
    element.getAnimations().filter((animation) => (
      animation instanceof CSSAnimation && animation.animationName === 'window-arrive'
    )).length
  ))).toBe(0);
  const before = await sidebar.boundingBox();
  if (!before) throw new Error('Profile identity rail is not measurable');

  const scrollTop = await scroller.evaluate((element) => {
    element.scrollTo({ top: element.scrollHeight });
    return element.scrollTop;
  });
  const after = await sidebar.boundingBox();
  if (!after) throw new Error('Profile identity rail disappeared after scrolling');

  expect(scrollTop).toBeGreaterThan(0);
  expect(Math.abs(after.y - before.y)).toBeLessThan(1);
});

test('leaves readable space between the profile headline and introduction', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/app/profile');

  const profile = page.getByRole('dialog', { name: 'Perfil' });
  const headline = profile.getByRole('heading', {
    name: 'Software, automatización e IA aplicada.',
  });
  const gap = await headline.evaluate((element) => {
    const summaryElement = element.parentElement?.querySelector('.profile-app__summary');
    if (!summaryElement) throw new Error('Profile introduction is missing');
    const summaryText = document.createRange();
    summaryText.selectNodeContents(summaryElement);
    const headlineBox = element.getBoundingClientRect();
    const summaryBox = summaryText.getBoundingClientRect();
    return summaryBox.top - headlineBox.bottom;
  });

  expect(gap).toBeGreaterThanOrEqual(24);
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

test('focusing an open window does not replay its arrival animation', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const academy = page.getByRole('dialog', { name: 'Academy' });
  const arrivalAnimations = () => academy.evaluate((element) => (
    element.getAnimations().filter((animation) => (
      animation instanceof CSSAnimation && animation.animationName === 'window-arrive'
    )).length
  ));

  await expect.poll(arrivalAnimations).toBe(0);
  await academy.dispatchEvent('mousedown');

  expect(await arrivalAnimations()).toBe(0);
});

test('Dock motion creates a continuous neighbour wave and settles cleanly', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const profile = page.locator('[data-dock-app="profile"]');
  const projects = page.locator('[data-dock-app="projects"]');
  const terminal = page.locator('[data-dock-app="terminal"]');
  await page.locator('.dock').evaluate((element) => {
    element.getAnimations().forEach((animation) => animation.finish());
  });
  await profile.evaluate((element) => {
    element.getAnimations({ subtree: true }).forEach((animation) => animation.finish());
  });
  const profileBox = await profile.boundingBox();
  if (!profileBox) throw new Error('Profile Dock icon is not measurable');

  await profile.hover();
  const scales = await Promise.all([profile, projects, terminal].map((icon) => (
    icon.evaluate((element) => Number.parseFloat(element.style.getPropertyValue('--dock-scale')))
  )));

  expect(scales[0]).toBeGreaterThan(1.38);
  expect(scales[1]).toBeGreaterThan(1);
  expect(scales[1]).toBeLessThan(scales[0]);
  expect(scales[2]).toBe(1);

  await profile.evaluate((element) => {
    element.getAnimations({ subtree: true }).forEach((animation) => animation.finish());
  });
  const hoveredButtonBox = await profile.boundingBox();
  const hoveredIconBox = await profile.locator('.dock__icon-motion').boundingBox();
  if (!hoveredButtonBox || !hoveredIconBox) throw new Error('Profile Dock motion is not measurable');
  expect(hoveredButtonBox.width).toBeCloseTo(profileBox.width, 0);
  expect(hoveredButtonBox.x).toBeCloseTo(profileBox.x, 0);
  expect(hoveredIconBox.width).toBeGreaterThan(profileBox.width);

  await page.mouse.move(20, 120);
  await expect.poll(() => profile.evaluate((element) => element.style.getPropertyValue('--dock-scale'))).toBe('1');
});

test('Dock tooltip follows a magnified icon without overlapping it', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const dock = page.locator('.dock');
  const terminal = page.locator('[data-dock-app="terminal"]');

  await dock.evaluate((element) => {
    element.getAnimations().forEach((animation) => animation.finish());
  });
  await terminal.locator('.dock__icon-motion').evaluate((element) => {
    element.getAnimations().forEach((animation) => animation.finish());
  });
  await terminal.hover();
  await terminal.locator('.dock__icon-motion').evaluate(async (element) => {
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
  });

  const clearance = await terminal.evaluate((element) => {
    const icon = element.querySelector<HTMLElement>('.dock__icon-motion')?.getBoundingClientRect();
    const button = element.getBoundingClientRect();
    const tooltip = getComputedStyle(element, '::before');
    if (!icon) return Number.NEGATIVE_INFINITY;

    const tooltipBottom = button.bottom - Number.parseFloat(tooltip.bottom);
    return icon.top - tooltipBottom;
  });
  expect(clearance).toBeGreaterThanOrEqual(8);
});

test('launches a closed app from its live Dock icon', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const dock = page.locator('[data-dock-app="contact"]');
  await dock.click();
  const contact = page.getByRole('dialog', { name: 'Contacto' });

  await expect(contact).toHaveAttribute('data-window-transition', 'open', { timeout: 300 });
  await expect(dock).toHaveAttribute('data-dock-launching', 'true', { timeout: 300 });
  const alignment = await contact.evaluate((element) => {
    const animation = element.getAnimations()[0];
    animation?.pause();
    if (animation) animation.currentTime = 0;
    const frame = element.getBoundingClientRect();
    const icon = document.querySelector<HTMLElement>(
      '[data-dock-app="contact"] .dock__icon-motion',
    )!.getBoundingClientRect();
    const result = {
      x: frame.left + frame.width / 2 - (icon.left + icon.width / 2),
      y: frame.top + frame.height / 2 - (icon.top + icon.height / 2),
    };
    animation?.play();
    return result;
  });
  expect(Math.abs(alignment.x)).toBeLessThan(3);
  expect(Math.abs(alignment.y)).toBeLessThan(3);
  await expect(contact).not.toHaveAttribute('data-window-transition', 'open', { timeout: 2_000 });
});

test('geometry transition preserves the previous window rectangle while maximizing', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const profile = page.getByRole('dialog', { name: 'Perfil' });
  const before = await profile.locator('..').boundingBox();
  if (!before) throw new Error('Profile window is not measurable');

  await page.getByRole('button', { name: 'Maximizar Perfil' }).click();
  await expect(profile).toHaveAttribute('data-window-geometry-transition', 'true', { timeout: 300 });
  const start = await profile.evaluate((element) => {
    const animation = element.getAnimations()[0];
    animation?.pause();
    if (animation) animation.currentTime = 0;
    const rect = element.getBoundingClientRect();
    animation?.play();
    return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
  });
  const desktopScroll = await page.locator('.desktop-shell').evaluate((element) => ({
    left: element.scrollLeft,
    top: element.scrollTop,
  }));
  expect(desktopScroll).toEqual({ left: 0, top: 0 });
  expect(Math.abs(start.x - before.x)).toBeLessThan(3);
  expect(Math.abs(start.y - before.y)).toBeLessThan(3);
  expect(Math.abs(start.width - before.width)).toBeLessThan(3);
  expect(Math.abs(start.height - before.height)).toBeLessThan(3);
  await expect(profile).not.toHaveAttribute('data-window-geometry-transition', 'true', { timeout: 2_000 });
});

test('Mission Control depth exposes real app identity and window state', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/');
  const profileDialog = page.getByRole('dialog', { name: 'Perfil' });
  await page.getByRole('button', { name: 'Minimizar Perfil' }).click();
  await expect(profileDialog).toBeHidden({ timeout: 2_000 });
  await page.getByRole('button', { name: 'Abrir Academy' }).click();
  await expect(page.getByRole('dialog', { name: 'Academy' })).not.toHaveAttribute('data-window-transition', 'open', { timeout: 2_000 });
  await page.getByRole('button', { name: 'Abrir Terminal' }).click();
  await expect(page.getByRole('dialog', { name: 'Terminal' })).not.toHaveAttribute('data-window-transition', 'open', { timeout: 2_000 });
  await page.getByRole('button', { name: 'Mostrar Mission Control' }).first().click();
  const mission = page.getByRole('dialog', { name: 'Mission Control' });
  const profile = mission.getByRole('button', { name: /^Restaurar Perfil/ });

  await expect(profile).toHaveAttribute('data-minimized', 'true');
  await expect(profile.locator('[data-app-icon="profile"]')).toBeVisible();
  await expect(mission.locator('[data-active="true"]')).toHaveCount(1);
  const previews = mission.locator('[data-mission-index]');
  await expect(previews).toHaveCount(4);
  await expect(mission.locator('[data-app-icon]')).toHaveCount(4);
  await expect(mission.locator('.mission-control__grid')).toHaveCSS('perspective', '1100px');
});

test('Mission Control keeps every open app reachable in a short viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 760 });
  await skipBoot(page);
  await page.goto('/');

  const dockApps = [
    ['terminal', 'Terminal'],
    ['finder', 'Finder'],
    ['contact', 'Contacto'],
  ] as const;
  for (const [appId, label] of dockApps) {
    await page.locator(`[data-dock-app="${appId}"]`).dispatchEvent('click');
    const dialog = page.getByRole('dialog', { name: label });
    await expect(dialog).toBeVisible();
    await expect(dialog).not.toHaveAttribute('data-window-transition', 'open', { timeout: 2_000 });
  }
  await page.keyboard.press('Control+K');
  await page.getByRole('searchbox', { name: 'Buscar en el portfolio' }).fill('Ajustes');
  await page.getByRole('option', { name: 'Abrir Ajustes' }).click();

  await page.getByRole('button', { name: 'Mostrar Mission Control' }).first().click();
  const mission = page.getByRole('dialog', { name: 'Mission Control' });
  const scrim = page.locator('.mission-control-scrim');
  const previews = mission.locator('[data-mission-index]');
  const lastPreview = previews.last();

  await expect(previews).toHaveCount(7);
  await expect(scrim).toHaveCSS('overflow-y', 'auto');
  await lastPreview.scrollIntoViewIfNeeded();
  await expect(lastPreview).toBeInViewport({ ratio: 0.99 });

  await lastPreview.click();
  await expect(mission).toBeHidden();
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
  await page.waitForTimeout(650);
  const profileBox = await profile.boundingBox();
  expect(profileBox?.width).toBeGreaterThanOrEqual(730);
  expect(profileBox?.width).toBeLessThanOrEqual(742);
  expect(profileBox?.height).toBeGreaterThan(730);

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
  await page.getByRole('button', { name: /^Restaurar Perfil/ }).click();
  await expect(page.getByRole('dialog', { name: 'Perfil' })).toBeVisible();

  await page.keyboard.press('Control+K');
  await expect(page.getByRole('dialog', { name: 'Spotlight' })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Buscar en el portfolio' }).fill('ClientFlow');
  await page.getByRole('option', { name: 'Proyecto ClientFlow' }).click();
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
  await expect(page.getByText('CRM y pipeline comercial')).toBeVisible();
  await expect(page).toHaveURL(/#\/projects\/clientflow$/);
});

test('keeps the project title visually separated from its summary', async ({ page }) => {
  await skipBoot(page);
  await page.setViewportSize({ width: 1235, height: 556 });
  await page.goto('/#/projects/spoofscope');

  const projectWindow = page.getByRole('dialog', { name: 'Proyectos' });
  const title = projectWindow.getByRole('heading', { name: 'SpoofScope' });
  const summary = projectWindow.locator('.projects-app__summary');

  const layout = await page.evaluate(({ titleElement, summaryElement }) => {
    const titleBounds = titleElement.getBoundingClientRect();
    const summaryBounds = summaryElement.getBoundingClientRect();
    const titleStyle = getComputedStyle(titleElement);

    return {
      gap: summaryBounds.top - titleBounds.bottom,
      lineHeight: Number.parseFloat(titleStyle.lineHeight),
      fontSize: Number.parseFloat(titleStyle.fontSize),
    };
  }, {
    titleElement: await title.elementHandle(),
    summaryElement: await summary.elementHandle(),
  });

  expect(layout.gap).toBeGreaterThanOrEqual(12);
  expect(layout.lineHeight).toBeGreaterThanOrEqual(layout.fontSize);
});

test('scrolls project details while keeping the vertical project rail fixed', async ({ page }) => {
  await skipBoot(page);
  await page.goto('/#/projects/spoofscope');
  await page.getByRole('button', { name: 'Maximizar Proyectos' }).click();

  const projectWindow = page.getByRole('dialog', { name: 'Proyectos' });
  await expect(projectWindow).toHaveAttribute('data-window-geometry-transition', 'true');
  await expect(projectWindow).not.toHaveAttribute('data-window-geometry-transition', 'true');
  const sidebar = projectWindow.locator('.projects-app__sidebar');
  const detail = projectWindow.locator('.projects-app__detail');
  const initialSidebarTop = await sidebar.evaluate((element) => element.getBoundingClientRect().top);

  await detail.evaluate((element) => element.scrollTo(0, element.scrollHeight));

  expect(await detail.evaluate((element) => element.scrollTop)).toBeGreaterThan(100);
  expect(await sidebar.evaluate((element) => element.getBoundingClientRect().top)).toBe(initialSidebarTop);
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
  await expect(page).toHaveURL(/#\/projects\/edgeos-studio$/);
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

for (const viewport of [{ width: 1440, height: 900 }, { width: 1024, height: 720 }, { width: 390, height: 844 }]) {
  test(`Shift is the second project and keeps the selected relief at ${viewport.width}px`, async ({ page }) => {
    await skipBoot(page);
    await page.setViewportSize(viewport);
    await page.goto('/#/app/projects');
    const projects = page.locator('.projects-app__list button');
    await expect(projects.first()).toContainText('EdgeOS Studio');
    await expect(projects.first()).toHaveAttribute('aria-pressed', 'true');
    await expect(projects.nth(1)).toContainText('Shift');
    await projects.nth(1).click();
    const card = page.locator('.projects-app[data-project="shift"]');
    await expect(projects.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(card.getByText('Proyecto 02 de 07')).toBeVisible();
    await expect(card.getByText('Demo · Código privado')).toBeVisible();
    await expect(card.getByRole('link', { name: /repositorio/i })).toHaveCount(0);
    const demo = card.getByRole('link', { name: 'Probar demo' });
    await expect(demo).toBeInViewport();
    await expect(demo).toHaveAttribute('href', '/shift/');
    await expect(card.getByRole('link', { name: 'Caso de estudio' })).toHaveAttribute('href', '/shift/#caso');
    expect(await card.locator('article').evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    await card.getByRole('button', { name: /Ana Pérez/ }).click();
    await expect(demo).toHaveAttribute('href', '/shift/#ana');
    await expect(card.getByText('Dos noches seguidas')).toBeVisible();
    await card.getByRole('button', { name: /Saúl Díaz/ }).click();
    await expect(demo).toHaveAttribute('href', '/shift/');
    await card.getByRole('button', { name: /EdgeOS Studio/ }).click();
    await expect(page.getByRole('link', { name: 'Probar simulador' })).toHaveAttribute('href', '/edgeos/');
  });
}
