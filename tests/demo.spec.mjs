import { test, expect } from '@playwright/test';
import { DEMO, styleOf } from './helpers.mjs';

test('?plain switches paperblade.css off, leaving plain Blades', async ({ page }) => {
  await page.goto(`${DEMO}?plain`);
  expect(await page.locator('#paperblade').evaluate((link) => link.disabled)).toBe(true);
  const { 'font-family': font } = await styleOf(page, 'body', ['font-family']);
  expect(font).toMatch(/^system-ui/);
});

test('?theme=dark and ?theme=light force a theme', async ({ page }) => {
  await page.goto(`${DEMO}?theme=dark`);
  expect(await page.locator('html').getAttribute('data-theme')).toBe('dark');
  expect((await styleOf(page, 'html', ['color-scheme']))['color-scheme']).toBe('dark');
  await page.goto(`${DEMO}?theme=light`);
  expect((await styleOf(page, 'html', ['color-scheme']))['color-scheme']).toBe('light');
});

test('?compact turns on Blades compact mode', async ({ page }) => {
  await page.goto(`${DEMO}?compact`);
  expect(await page.locator('html').getAttribute('data-compact')).toBe('');
});

test('the dialog opens and closes', async ({ page }) => {
  await page.goto(DEMO);
  await page.click('#open-dialog');
  await expect(page.locator('#demo-dialog')).toHaveAttribute('open', '');
  await page.locator('#demo-dialog button', { hasText: 'Cancel' }).click();
  await expect(page.locator('#demo-dialog')).not.toHaveAttribute('open', '');
});

test('the popover menu opens directly under its button', async ({ page }) => {
  await page.goto(DEMO);
  const button = page.locator('#menus [popovertarget]');
  await button.click();
  const b = await button.boundingBox();
  const m = await page.locator('#menus [popover]').boundingBox();
  expect(Math.abs(m.x - b.x)).toBeLessThan(8);
  expect(Math.abs(m.y - (b.y + b.height))).toBeLessThan(8);
});

test.describe('page structure', () => {
  test.beforeEach(async ({ page }) => { await page.goto(DEMO); });

  test('every section follows the template', async ({ page }) => {
    const problems = await page.locator('main section').evaluateAll((sections) => sections.flatMap((s) => {
      const issues = [];
      const name = s.id || s.querySelector('h2')?.textContent || '(unnamed)';
      if (!s.id) issues.push('no id');
      if (!s.querySelector(':scope > h2')) issues.push('no h2');
      if (!s.querySelector(':scope > h2 + p')) issues.push('no description after the h2');
      if (!s.querySelector(':scope > .demo-back a[href="#top"]')) issues.push('no back-to-top link');
      return issues.map((issue) => `${name}: ${issue}`);
    }));
    expect(problems).toEqual([]);
  });

  test('every contents link points to a section', async ({ page }) => {
    const broken = await page.locator('.demo-contents a').evaluateAll((links) =>
      links.map((a) => a.getAttribute('href')).filter((href) => !document.querySelector(`section${href}`)));
    expect(broken).toEqual([]);
  });

  test('every example is followed by its HTML, and the HTML matches the example', async ({ page }) => {
    const mismatches = await page.locator('.demo-example').evaluateAll((examples) => {
      // Parse both through the same HTML parser and compare with whitespace collapsed,
      // so formatting differences don't count.
      const normalise = (markup) => {
        const t = document.createElement('template');
        t.innerHTML = markup;
        return t.innerHTML.replace(/\s+/g, ' ').replace(/> </g, '><').trim();
      };
      return examples.flatMap((example) => {
        const section = example.closest('section');
        const label = `${section.id} #${[...section.querySelectorAll('.demo-example')].indexOf(example) + 1}`;
        const details = example.nextElementSibling;
        if (!details?.matches('details.demo-code') || details.querySelector('summary')?.textContent !== 'Show HTML')
          return [`${label}: no "Show HTML" block after the example`];
        const shown = normalise(details.querySelector('pre code').textContent);
        const live = normalise(example.innerHTML);
        return shown === live ? [] : [`${label}: the HTML differs from the example`];
      });
    });
    expect(mismatches).toEqual([]);
  });
});
