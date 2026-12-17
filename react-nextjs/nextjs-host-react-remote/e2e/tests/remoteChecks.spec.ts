import { test, expect } from '@playwright/test';
import { Constants } from '../../../../playwright-e2e/fixtures/constants';

test('renders the standalone React app', async ({ page }) => {
  await page.goto('http://localhost:8081/');
  await expect(
    page.getByText(Constants.commonPhrases.nextJsHostReactRemoteApp.messages.remotes.page),
  ).toBeVisible();
});
