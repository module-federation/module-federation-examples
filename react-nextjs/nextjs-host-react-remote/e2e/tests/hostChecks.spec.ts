import { test, expect } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { baseSelectors, commonSelectors } from '../../../../playwright-e2e/common/selectors';
import { Constants } from '../../../../playwright-e2e/fixtures/constants';
import { CommonTestData } from '../../../../playwright-e2e/fixtures/commonTestData';

const HOST_BASE_URL = 'http://localhost:8080/';
const ROOT_FILE_PATH = path.resolve(__dirname, '../../host/pages/index.js');
const START_MESSAGE = Constants.commonConstantsData.nextJsAppsCommonPhrases.messages.start;
const CHANGED_MESSAGE = START_MESSAGE.replace('started', 'TESTED');

const remoteComponentMessage =
  Constants.commonPhrases.nextJsHostReactRemoteApp.messages.remotes.component;

test('loads the navigation from the React remote', async ({ page }) => {
  const entry = page.waitForResponse('http://localhost:8081/remoteEntry.js');
  await page.goto(HOST_BASE_URL);
  expect((await entry).ok()).toBe(true);
  await expect(page.getByRole('navigation')).toContainText(remoteComponentMessage);
});

test.describe('Host page checks', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(HOST_BASE_URL);
  });

  test('header link has expected color', async ({ page }) => {
    const headerLink = page
      .locator(`${baseSelectors.tags.headers.h1} ${baseSelectors.tags.coreElements.link}`)
      .filter({ hasText: CommonTestData.nextJsAppsHeaderLinkName });
    await expect(headerLink).toHaveCSS('color', Constants.color.skyBlue);
  });

  test('remote component has themed background color', async ({ page }) => {
    const remoteComponent = page
      .locator(baseSelectors.tags.navigation)
      .filter({ hasText: remoteComponentMessage });
    await expect(remoteComponent).toHaveCSS('background-color', Constants.color.lightMint);
  });

  test('renders four link cards', async ({ page }) => {
    await expect(page.locator(commonSelectors.nextJsAppsLinkCard)).toHaveCount(
      Constants.commonConstantsData.commonIndexes.four,
    );
  });

  test('shows expected link card copy', async ({ page }) => {
    for (const text of Constants.commonConstantsData.nextJsAppsCommonPhrases.linksCardsText) {
      const card = page.locator(commonSelectors.nextJsAppsLinkCard).filter({ hasText: text });
      await expect(card).toBeVisible();
    }
  });

  test('updates card style on hover', async ({ page }) => {
    await expect(page.getByRole('navigation')).toBeVisible();
    for (const text of Constants.commonConstantsData.nextJsAppsCommonPhrases.linksCardsText) {
      const card = page.locator(commonSelectors.nextJsAppsLinkCard).filter({ hasText: text });
      await expect(card).not.toHaveCSS('color', Constants.color.skyBlue);
      await card.hover();
      await expect(card).toHaveCSS('color', Constants.color.skyBlue);
    }
  });

  test('reflects root file content changes', async ({ page }) => {
    const introParagraph = page
      .locator(baseSelectors.tags.paragraph)
      .filter({ hasText: START_MESSAGE });
    await expect(introParagraph).toBeVisible();

    const initialContent = await readFile(ROOT_FILE_PATH, 'utf-8');
    const changedContent = initialContent.replace('Get started', 'Get TESTED');

    try {
      await writeFile(ROOT_FILE_PATH, changedContent, 'utf-8');
      const changedParagraph = page
        .locator(baseSelectors.tags.paragraph)
        .filter({ hasText: CHANGED_MESSAGE });
      await expect(changedParagraph).toBeVisible();
    } finally {
      await writeFile(ROOT_FILE_PATH, initialContent, 'utf-8');
    }
    await expect(introParagraph).toBeVisible();
  });
});
