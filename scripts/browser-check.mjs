import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const build = JSON.parse(readFileSync('out/build-config.json', 'utf8'));
const port = Number(process.env.QA_PORT || 4173);
const origin = `http://127.0.0.1:${port}`;
const base = `${origin}${build.basePath}`;
const output = resolve(process.env.QA_OUTPUT_DIR || 'output/qa');
mkdirSync(output, { recursive: true });
const server = spawn(process.execPath, ['server/index.ts'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: {
    ...process.env,
    PORT: String(port),
    NODE_ENV: 'development',
    INQUIRY_ADAPTER: 'mock',
    RATE_LIMIT_MODE: 'memory',
    ALLOWED_ORIGINS: origin,
  },
});
await new Promise((done, reject) => {
  server.stdout.once('data', done);
  server.once('error', reject);
  server.once('exit', (code) => reject(new Error(`Server exited: ${code}`)));
});
const edgePath = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = await chromium
  .launch({
    executablePath:
      process.env.PLAYWRIGHT_EXECUTABLE_PATH ||
      (process.platform === 'win32' && existsSync(edgePath) ? edgePath : undefined),
  })
  .catch((error) => {
    server.kill();
    throw error;
  });
const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
const routes = [
  '',
  'about',
  'services',
  'services/construction',
  'services/healthcare',
  'services/technology',
  'industries',
  'approach',
  'leadership',
  'insights',
  'contact',
  'request-quote',
  'privacy',
  'terms',
];
let audits = 0;
try {
  for (const width of [1440, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 960 });
    for (const route of routes) {
      const response = await page.goto(`${base}/${route ? route + '/' : ''}`);
      assert.equal(response.status(), 200, `${route} at ${width}`);
      await page.locator('h1').waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('h1').count(), 1, `One h1: ${route}`);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `Horizontal overflow: ${route} at ${width}`,
      );
      if (width === 1440 || width === 375) {
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        assert.deepEqual(
          results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
          [],
          `Accessibility: ${route} at ${width}`,
        );
        audits++;
      }
      if (route === '') {
        await page.locator('.hero-image img').evaluate((image) => image.decode());
      }
      if (route === '' || (route === 'contact' && [1440, 375].includes(width)))
        await page.screenshot({
          path: `${output}/${route || 'home'}-${width}.png`,
          fullPage: route === 'contact',
        });
      if (route === '' && width === 1440) {
        await page.screenshot({ path: `${output}/home-full.png`, fullPage: true });
        for (const section of [
          'technology-band',
          'why-section',
          'approach-section',
          'leadership-section',
          'cta-band',
        ])
          await page.locator(`.${section}`).screenshot({ path: `${output}/${section}.png` });
      }
      if (route === 'services/construction' && width === 1440) {
        for (const image of await page.locator('.sample-grid img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate((element) => element.decode());
          assert.ok(await image.evaluate((element) => element.naturalWidth > 0));
        }
        await page.getByRole('heading', { level: 1 }).click();
        await page
          .locator('.construction-pricing')
          .screenshot({ path: `${output}/construction-pricing.png` });
        await page
          .locator('.sample-section')
          .screenshot({ path: `${output}/construction-samples.png` });
      }
    }
  }
  await page.goto(`${base}/`);
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  assert.equal(await page.getByRole('dialog').isVisible(), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').isVisible(), false);
  assert.equal(
    await page
      .getByRole('button', { name: 'Open navigation menu' })
      .evaluate((el) => el === document.activeElement),
    true,
  );
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Contact', exact: true })
    .click();
  await page.waitForURL('**/contact/');
  assert.ok(page.url().endsWith('/contact/'));
  assert.equal(await page.getByRole('dialog').isVisible(), false);
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto(`${base}/services/construction/`);
  const faq = page.getByText('Is an estimate a guaranteed construction cost?', { exact: true });
  await faq.click();
  assert.equal(
    await page.getByText('No. Estimates support project decisions', { exact: false }).isVisible(),
    true,
  );
  await page.goto(`${base}/contact/?interest=healthcare`);
  assert.equal(await page.locator('#interest').inputValue(), 'Healthcare planning inquiry');
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  assert.equal(
    await page
      .getByRole('alert')
      .filter({ hasText: 'Please review the highlighted fields.' })
      .isVisible(),
    true,
  );
  await page.getByLabel('Name *', { exact: true }).fill('Example Contact');
  await page.getByLabel('Work email *', { exact: true }).fill('contact@example.com');
  await page.getByLabel('Organization *', { exact: true }).fill('Example Company');
  await page
    .getByLabel('Message *', { exact: true })
    .fill('Test business inquiry; no private information.');
  await page.locator('#consent').check();
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  if (build.inquiryEndpoint) {
    await page.getByText('Test complete. No email was sent.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Start another inquiry' }).click();
    await page.getByLabel('Name *', { exact: true }).fill('Example Contact');
    await page.getByLabel('Work email *', { exact: true }).fill('contact@example.com');
    await page.getByLabel('Organization *', { exact: true }).fill('Example Company');
    await page.locator('#interest').selectOption('Construction consulting');
    await page
      .getByLabel('Message *', { exact: true })
      .fill('Retain this test message on delivery failure.');
    await page.locator('#consent').check();
    await page.route('**/api/inquiry', (route) =>
      route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Your inquiry could not be delivered. Please try again later.',
        }),
      }),
    );
    await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
    await page
      .getByRole('alert')
      .filter({ hasText: 'Your inquiry could not be delivered.' })
      .waitFor();
    assert.equal(
      await page.locator('#message').inputValue(),
      'Retain this test message on delivery failure.',
    );
    await page.unroute('**/api/inquiry');
  } else
    await page
      .getByRole('alert')
      .filter({ hasText: 'Your information has not been sent.' })
      .waitFor();
  await page.goto(`${base}/request-quote/`);
  await page.getByRole('button', { name: 'Request an estimate', exact: true }).click();
  assert.ok((await page.locator('.error-summary').innerText()).includes('services'));
  await page.getByLabel('Name *', { exact: true }).fill('Example Contact');
  await page.getByLabel('Work email *', { exact: true }).fill('contact@example.com');
  await page.getByLabel('Company *', { exact: true }).fill('Example Company');
  await page.getByLabel('Project name *', { exact: true }).fill('Example project');
  await page.getByLabel('Project type *', { exact: true }).selectOption('Commercial');
  await page.getByLabel('Quantity takeoffs', { exact: true }).check();
  await page.getByLabel('Trade / scope of work *', { exact: true }).selectOption('Flooring');
  await page.getByLabel('Approximate scope *', { exact: true }).fill('Example high-level scope.');
  await page.getByLabel('Message *', { exact: true }).fill('Example quotation inquiry.');
  await page.locator('#consent').check();
  await page.getByRole('button', { name: 'Request an estimate', exact: true }).click();
  await page
    .getByText(
      build.inquiryEndpoint
        ? 'Test complete. No email was sent.'
        : 'Inquiry delivery is not available yet. Your information has not been sent. Please check back soon.',
      { exact: true },
    )
    .waitFor();
  assert.equal((await page.goto(`${base}/missing-page/`)).status(), 404);
  await page.getByRole('heading', { name: 'Let’s get you back on track.' }).waitFor();
  assert.deepEqual(errors, [], 'Browser runtime errors');
  await page.setViewportSize({ width: 1003, height: 1568 });
  await page.goto(`${base}/`);
  await page.locator('.hero-image img').evaluate((image) => image.decode());
  await page.screenshot({ path: `${output}/home-concept-native.png` });
  console.log(
    `Verified ${routes.length} routes at 375/768/1024/1440px, ${audits} accessibility audits, navigation focus, FAQ, forms, honest delivery states and 404. Screenshots: ${output}`,
  );
} finally {
  await browser.close();
  server.kill();
}
