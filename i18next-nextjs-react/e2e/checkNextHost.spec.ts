import { expect, test, type Page } from '@playwright/test';
import { Constants } from '../../playwright-e2e/fixtures/constants';

const { nextHost, remote } = Constants.updatedConstantsData.reactAppsTranslations;

async function expectLanguage(page: Page, language: 'english' | 'francais') {
  for (const section of [nextHost, remote]) {
    const { title, text, button } = section[language];
    await expect(page.getByText(title, { exact: true })).toBeVisible();
    await expect(page.getByText(text, { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: button, exact: true })).toBeVisible();
  }
}

test.describe('i18next Next.js host', () => {
  test.beforeEach(async ({ page }) => {
    const entry = page.waitForResponse('http://localhost:3002/remoteEntry.js');
    await page.goto('/');
    expect((await entry).ok()).toBe(true);
    await expectLanguage(page, 'english');
  });

  for (const [name, source] of Object.entries({ 'Next.js host': nextHost, 'React remote': remote })) {
    test(`the ${name} button switches both sections to French and back`, async ({ page }) => {
      await page.getByRole('button', { name: source.english.button, exact: true }).click();
      await expectLanguage(page, 'francais');
      await page.getByRole('button', { name: source.francais.button, exact: true }).click();
      await expectLanguage(page, 'english');
    });
  }

  test('restores French after reload without hydration errors', async ({ page }) => {
    await page.getByRole('button', { name: remote.english.button, exact: true }).click();
    await expectLanguage(page, 'francais');
    await page.reload();
    await expectLanguage(page, 'francais');
    expect(await page.pageErrors()).toEqual([]);
  });
});
