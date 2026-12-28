import { expect, test } from '@playwright/test';

for (const viewport of [{ width: 1440, height: 900 }, { width: 1024, height: 720 }, { width: 390, height: 844 }]) {
  test(`EdgeOS Studio opens the level simulator at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript(() => sessionStorage.setItem('jmdcore-os:boot-seen', 'true'));
    await page.goto(viewport.width === 1024 ? '/#/projects/edgeos-studio' : '/#/app/projects');
    const first = page.locator('.projects-app__list button').first();
    await expect(first).toHaveAttribute('aria-pressed', 'true');
    await expect(first).toContainText('EdgeOS Studio');
    await expect(page.getByText('Proyecto 01 de 07', { exact: true })).toBeVisible();
    await expect(page.getByText('Proyecto principal', { exact: true })).toBeVisible();
    const card = page.locator('.projects-app[data-project="edgeos-studio"]');
    await expect(card.getByRole('heading', { name: 'EdgeOS Studio' })).toBeVisible();
    await expect(card.getByRole('link', { name: /Abrir repositorio/ })).toHaveAttribute(
      'href',
      'https://github.com/JMDcore/esp32-edgeos-studio',
    );
    const detail = card.locator('article');
    expect(await detail.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const link = card.getByRole('link', { name: 'Probar simulador' });
    await expect(link).toBeInViewport();
    const [demo] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(demo).toHaveURL(/\/edgeos\/$/);
    await expect(demo.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(demo.locator('.bench')).toBeVisible();
    await expect(demo.locator('.scope .lane')).toHaveCount(2);
    await expect(demo.locator('body')).toContainText('Estación de nivel');
  });
}
