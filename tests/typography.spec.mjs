import { test, expect } from '@playwright/test';
import { DEMO, styleOf, isDark } from './helpers.mjs';

test.beforeEach(async ({ page }) => { await page.goto(DEMO); });

test('text is set in Inter', async ({ page }) => {
  const { 'font-family': font } = await styleOf(page, 'body', ['font-family']);
  expect(font).toMatch(/^"Inter Variable"/);
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    [...document.fonts].some((f) => f.family.includes('Inter Variable') && f.status === 'loaded'));
  expect(loaded).toBe(true);
});