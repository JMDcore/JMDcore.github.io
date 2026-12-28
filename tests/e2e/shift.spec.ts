import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function verifyLayout(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()!.width,
  );
  const audit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(audit.violations).toEqual([]);
}

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`Shift compares the original and the replacement at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const writes: string[] = [];
    page.on('request', (request) => {
      if (request.method() !== 'GET' || ['fetch', 'xhr'].includes(request.resourceType()))
        writes.push(request.url());
    });
    const button = (name: string) => page.getByRole('button', { name, exact: true });
    await page.goto('/shift/');
    await expect(button('Simular ausencia')).toBeInViewport();
    await expect(page.locator('.stats')).toContainText('35/35');
    await verifyLayout(page);

    await button('Simular ausencia').click();
    await expect(page.locator('.stats')).toContainText('272 h');
    await expect(page.locator('.choice[aria-pressed=true]')).toContainText('Saúl Díaz');
    await page.locator('.rejects summary').click();
    await expect(page.locator('.rejects')).toContainText('Bruno León');
    await expect(page.locator('.rejects')).toContainText('0 h de descanso después');
    await button('Revisar cambio').click();
    await expect(page.locator('.transfer')).toContainText('16 → 24 h');
    await button('Original · v1').click();
    await expect(page.locator('.transfer')).toContainText('Turno original');
    await expect(button('Publicar versión 2')).toHaveCount(0);
    await button('Propuesta').click();
    await button('Publicar versión 2').click();
    await expect(page.locator('.version')).toContainText('Publicada · v2');
    await button('Ver semana de Saúl').click();
    await expect(page.getByRole('dialog')).toContainText('24 h');
    await expect(page.locator('.personal-row.spot')).toContainText('Sábado 6');
    await page.keyboard.press('Escape');
    await button('Reiniciar').click();
    await expect(page.locator('.version')).toContainText('Publicada · v1');

    await button('Modo claro').click();
    await button('Cambiar turno').click();
    const picker = page.getByRole('dialog');
    await picker.getByRole('button', { name: /Lunes/ }).click();
    await picker.getByRole('button', { name: /Carla Martín/ }).click();
    await button('Simular ausencia').click();
    await expect(page.getByRole('heading', { name: 'Sin relevo directo.' })).toBeVisible();
    await expect(page.locator('.rejects>div')).toHaveCount(7);
    await expect(button('Revisar cambio')).toHaveCount(0);
    await verifyLayout(page);
    await button('Deshacer ausencia').click();
    await expect(page.locator('.stats')).toContainText('35/35');
    expect(writes).toEqual([]);
  });
}

test('Shift carries the portfolio selection to the demo and preserves it when reading the case study', async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem('jmdcore-os:boot-seen', 'true'));
  await page.goto('/#/projects/shift');
  const project = page.locator('[data-project="shift"]');
  await project.getByRole('button', { name: /Ana Pérez/ }).click();
  const [demo] = await Promise.all([
    page.waitForEvent('popup'),
    project.getByRole('link', { name: 'Probar demo' }).click(),
  ]);
  await expect(demo).toHaveURL(/\/shift\/#ana$/);
  const selected = demo.locator('.choice[aria-pressed=true]');
  await expect(selected).toContainText('Ana Pérez');
  await demo.getByRole('link', { name: 'Caso de estudio' }).click();
  await expect(demo.locator('#case')).toBeVisible();
  await expect(demo.locator('#case h1')).toContainText('34 turnos intactos');
  await expect(demo.locator('#back')).toHaveAttribute('href', '/#/projects/shift');
  await demo.locator('#story').click();
  await expect(selected).toContainText('Ana Pérez');
  await demo.getByRole('button', { name: 'Revisar cambio' }).click();
  await demo.getByRole('button', { name: 'Publicar versión 2' }).click();
  await expect(demo.locator('.transfer')).toContainText('32 → 40 h');
  await demo.reload();
  await expect(demo.locator('.version')).toContainText('Publicada · v1');
});

test('All 35 absences preserve unrelated shifts and explain all 245 decisions', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/shift/');
  await expect(page.locator('.slot')).toHaveCount(35);
  const result = await page.evaluate(() => {
    const buttons = (selector: string) => Array.from(document.querySelectorAll<HTMLButtonElement>(selector));
    const click = (selector: string) => buttons(selector)[0].click();
    const roster = () =>
      buttons('.slot')
        .map((slot) => {
          const row = slot.closest('.week-row')!;
          return slot.dataset.id + ':' + row.querySelector<HTMLButtonElement>('.who')!.dataset.id;
        })
        .sort();
    const before = roster();
    let valid = 0,
      rejected = 0,
      blocked = 0;
    for (const entry of before) {
      const [id] = entry.split(':');
      const select = () => {
        click('[data-act=reset]');
        click('.slot[data-id="' + id + '"]');
        click('[data-act=simulate]');
      };
      select();
      const options = buttons('.choice').map((b) => b.dataset.id);
      const reasons = document.querySelectorAll('.rejects>div small');
      if (
        options.length + reasons.length !== 7 ||
        Array.from(reasons).some((el) => !el.textContent?.trim())
      ) {
        throw new Error('Missing decision for ' + id);
      }
      rejected += reasons.length;
      if (!options.length) {
        blocked++;
        if (buttons('[data-act=review],[data-act=publish]').length) throw new Error('Unsafe publication');
      }
      for (const option of options) {
        select();
        click('.choice[data-id="' + option + '"]');
        click('[data-act=review]');
        click('[data-act=publish]');
        const after = roster();
        const expected = before.map((value) => (value === entry ? id + ':' + option : value)).sort();
        if (after.join() !== expected.join()) throw new Error('Unexpected change in ' + id);
        valid++;
      }
    }
    return { valid, rejected, blocked };
  });
  expect(result).toEqual({ valid: 38, rejected: 207, blocked: 6 });
});
