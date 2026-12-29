import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium, devices, webkit } from 'playwright';
import { teamMembers } from '../content/leadership.ts';
import { verifyYamMobileGallery } from './yam-portfolio-check.mjs';

const build = JSON.parse(readFileSync('out/build-config.json', 'utf8'));
const port = Number(process.env.MOBILE_QA_PORT || 4175);
const origin = `http://127.0.0.1:${port}`;
const base = `${origin}${build.basePath}`;
const output = resolve(process.env.QA_OUTPUT_DIR || 'output/qa', 'mobile');
mkdirSync(output, { recursive: true });
const engine = process.env.MOBILE_BROWSER || 'webkit';
assert.ok(['webkit', 'chromium'].includes(engine));
const server = spawn(process.execPath, ['server/index.ts'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, PORT: String(port), NODE_ENV: 'development' },
});
let browser;
let page;
const failures = [];
const runtimeErrors = [];
const routes = build.routes;
const landings = ['', 'construction', 'technology', 'healthcare'];
const sizes = [
  [320, 568],
  [360, 740],
  [375, 667],
  [390, 844],
  [402, 874],
  [430, 932],
  [440, 956],
  [844, 390],
];

// Inspect actual text rectangles, including text concealed by an overflowing ancestor.
// Checking document.scrollWidth alone misses content clipped inside a card or hero.
function inspectLayout() {
  const width = document.documentElement.clientWidth;
  const issues = [];
  if (document.documentElement.scrollWidth > width + 1) issues.push('horizontal page overflow');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (
      !node.textContent.trim() ||
      !parent ||
      parent.closest('script,style,svg,[aria-hidden="true"],.sr-only,.honeypot')
    )
      continue;
    if (getComputedStyle(parent).visibility === 'hidden') continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (!rect.width || !rect.height) continue;
      const text = node.textContent.trim().slice(0, 65);
      if (rect.left < -2 || rect.right > width + 2) {
        issues.push(`text outside screen: ${text}`);
        break;
      }
      for (let ancestor = parent; ancestor; ancestor = ancestor.parentElement) {
        const style = getComputedStyle(ancestor);
        const bounds = ancestor.getBoundingClientRect();
        if (
          (['hidden', 'clip'].includes(style.overflowX) &&
            (rect.left < bounds.left - 2 || rect.right > bounds.right + 2)) ||
          (['hidden', 'clip'].includes(style.overflowY) &&
            (rect.top < bounds.top - 2 || rect.bottom > bounds.bottom + 2))
        ) {
          issues.push(`clipped text: ${text}`);
          break;
        }
      }
    }
  }

  return [...new Set(issues)];
}

try {
  await new Promise((done, reject) => {
    server.stdout.once('data', done);
    server.once('error', reject);
    server.once('exit', (code) => reject(new Error(`Mobile server exited: ${code}`)));
  });
  const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
  browser =
    engine === 'webkit'
      ? await webkit.launch()
      : await chromium.launch({
          executablePath: process.platform === 'win32' && existsSync(edge) ? edge : undefined,
        });
  const phone = { ...devices['iPhone 13'] };
  delete phone.defaultBrowserType;
  const context = await browser.newContext({ ...phone, reducedMotion: 'reduce' });
  page = await context.newPage();
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  let checked = 0;
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    for (const route of routes) {
      await page.goto(`${base}/${route}${route ? '/' : ''}`);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('h1').count(), 1, `Missing page content: ${route}`);
      const issues = await page.evaluate(inspectLayout);
      for (const issue of issues) failures.push(`${width}x${height} /${route}: ${issue}`);
      const touchIssues = await page
        .locator(
          'button:not([hidden]),.button,.service-card-link,.text-link,input:not([type="checkbox"]):not([tabindex="-1"]),select,textarea',
        )
        .evaluateAll((elements) =>
          elements.flatMap((element) => {
            const rect = element.getBoundingClientRect();
            if (!rect.width || !rect.height || element.closest('.honeypot')) return [];
            return rect.height < 43.5 || rect.width < 43.5
              ? [
                  `small touch target: ${(element.textContent || element.getAttribute('aria-label') || element.tagName).trim().slice(0, 45)}`,
                ]
              : [];
          }),
        );
      for (const issue of touchIssues) failures.push(`${width}x${height} /${route}: ${issue}`);
      if (route === '' && [375, 390, 440, 844].includes(width)) {
        await page.screenshot({ path: `${output}/home-${width}.png`, scale: 'css' });
      }
      if (landings.includes(route) && width === 375)
        await page.screenshot({
          path: `${output}/${route || 'parent'}-home-375.png`,
          scale: 'css',
        });
      if (landings.includes(route) && height >= 568 && width <= 440) {
        const openingLink = await page
          .locator(
            route === 'construction'
              ? '.yam-hero .button-row .button'
              : '.enterprise-hero .text-link',
          )
          .last()
          .boundingBox();
        assert.ok(
          openingLink && openingLink.y + openingLink.height <= height,
          `Opening actions fit the portrait viewport: ${route || 'parent'} ${width}x${height}`,
        );
      }
      checked++;
    }
  }
  for (const [width, height] of [
    [375, 667],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(`${base}/`);
    await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
    const position = await page.evaluate(() => window.scrollY);
    await page.getByRole('button', { name: 'Open navigation menu' }).tap();
    assert.equal(
      await page.evaluate(() => document.body.style.position),
      'fixed',
      'Menu locks background',
    );
    const menu = page.getByRole('dialog', { name: 'Navigation menu' });
    assert.equal(await menu.isVisible(), true);
    const bounds = await menu.boundingBox();
    assert.ok(
      bounds && bounds.y >= -1 && bounds.y + bounds.height <= height + 1,
      'Menu fits screen height',
    );
    await page.getByRole('button', { name: 'Close navigation menu' }).tap();
    assert.equal(await menu.isVisible(), false);
    assert.equal(await page.evaluate(() => document.body.style.position), '');
    assert.ok(
      Math.abs((await page.evaluate(() => window.scrollY)) - position) <= 1,
      'Menu restores scroll position',
    );
    await page.getByRole('button', { name: 'Open navigation menu' }).tap();
    await page
      .getByRole('navigation', { name: 'Mobile navigation', exact: true })
      .getByRole('link', { name: 'Contact', exact: true })
      .tap();
    await page.waitForURL('**/contact/');
    assert.equal(
      await page.evaluate(() => document.body.style.position),
      '',
      'Navigation releases scroll lock',
    );
    const field = page.getByRole('textbox').first();
    await field.tap();
    await field.fill('Mobile layout test');
    assert.ok(
      await field.evaluate((el) => parseFloat(getComputedStyle(el).fontSize) >= 16),
      'Readable non-zooming input size',
    );
    await page.setViewportSize({ width, height: 430 });
    await field.scrollIntoViewIfNeeded();
    const fieldBounds = await field.boundingBox();
    const headerHeight = await page
      .locator('header')
      .evaluate((el) => el.getBoundingClientRect().bottom);
    assert.ok(
      fieldBounds && fieldBounds.y >= headerHeight && fieldBounds.y + fieldBounds.height <= 430,
      'Focused field remains reachable in short viewport',
    );
  }
  await page.goto(`${base}/technology/services/`);
  await page.goto(`${base}/leadership/`);
  await page.getByLabel('Country', { exact: true }).selectOption('Pakistan');
  assert.equal(
    await page.locator('.team-card').count(),
    teamMembers.filter((person) => person.country === 'Pakistan').length,
    'Mobile country filter includes the construction project manager',
  );
  const networkControls = page.locator('.network-country-controls');
  await networkControls
    .getByRole('button', { name: 'Philippines Planned Expansion', exact: true })
    .tap();
  const controlsBounds = await networkControls.boundingBox();
  const panelBounds = await page.locator('.network-location-panel').boundingBox();
  assert.ok(
    controlsBounds.y < panelBounds.y,
    'Mobile location controls precede the changing panel',
  );
  assert.equal(await page.locator('.network-location-panel h3').textContent(), 'Philippines');
  await networkControls.getByRole('button', { name: 'Germany', exact: true }).tap();
  await page
    .locator('.network-people')
    .getByRole('link', { name: /M\. Kashan/ })
    .tap();
  await page.waitForURL('**/leadership/muhammad-kashan/');
  assert.equal(await page.locator('h1').textContent(), 'M. Kashan');
  await page.goto(`${base}/technology/services/`);
  await page.getByRole('link', { name: 'Discuss this service: Google Ads', exact: true }).tap();
  await page.waitForURL('**/contact/?interest=technology&service=Google+Ads');
  assert.equal(await page.locator('#interest').inputValue(), 'RGC Tech and AI');
  assert.equal(await page.locator('#message').inputValue(), 'I would like to discuss Google Ads.');
  await page.setViewportSize({ width: 375, height: 667 });
  for (const route of [
    '',
    'construction',
    'technology',
    'healthcare',
    'construction/services',
    'healthcare/services',
    'technology/services',
    'leadership',
    'leadership/muhammad-shahmeer-adnan',
    'leadership/muhammad-raza',
    'contact',
    'construction/request-quote',
  ]) {
    await page.goto(`${base}/${route}${route ? '/' : ''}`);
    await page.evaluate(() => {
      const elements = [
        ...document.querySelectorAll(
          'main h1,main h2,main h3,main h4,main li,main p,main .text-link,main .button,main label,main legend',
        ),
      ];
      const sizes = elements.map((el) => parseFloat(getComputedStyle(el).fontSize));
      elements.forEach((el, index) => {
        el.style.setProperty('font-size', `${sizes[index] * 2}px`, 'important');
      });
    });
    for (const issue of await page.evaluate(inspectLayout))
      failures.push(`200% content text /${route}: ${issue}`);
  }
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(`${base}/`);
  await page.evaluate(() => {
    document.documentElement.style.setProperty('--safe-left', '47px');
    document.documentElement.style.setProperty('--safe-right', '47px');
    document.documentElement.style.setProperty('--safe-bottom', '21px');
  });
  const safePadding = await page.locator('.header-inner').evaluate((el) => ({
    left: parseFloat(getComputedStyle(el).paddingLeft),
    right: parseFloat(getComputedStyle(el).paddingRight),
  }));
  assert.ok(
    safePadding.left >= 47 && safePadding.right >= 47,
    'Landscape cutout space is respected',
  );
  assert.deepEqual(
    await page.evaluate(inspectLayout),
    [],
    'Safe-area simulation remains unclipped',
  );
  const viewport = await page.locator('meta[name="viewport"]').getAttribute('content');
  assert.ok(
    viewport.includes('viewport-fit=cover') &&
      !/user-scalable=no|maximum-scale=1(?:,|$)/.test(viewport),
    'Edge-to-edge viewport preserves user zoom',
  );
  const motionContext = await browser.newContext({
    ...phone,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'no-preference',
  });
  const motionPage = await motionContext.newPage();
  await motionPage.addInitScript(() => {
    window.__mobileWebGLContexts = 0;
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (/webgl/.test(type)) window.__mobileWebGLContexts++;
      return getContext.call(this, type, ...args);
    };
  });
  motionPage.on('pageerror', (error) => runtimeErrors.push(error.message));
  await motionPage.goto(`${base}/technology/`);
  await motionPage.locator('.technology-band').scrollIntoViewIfNeeded();
  await motionPage.waitForFunction(
    () => document.querySelector('.ambient-hills').dataset.inView === 'true',
  );
  assert.equal(
    await motionPage.locator('.ambient-hills').getAttribute('data-rendered'),
    'fallback',
    'Touch devices use the light wireframe',
  );
  await motionPage.getByRole('button', { name: 'Pause background animation' }).tap();
  assert.equal(
    await motionPage
      .locator('.hills-fallback')
      .evaluate((el) => getComputedStyle(el).animationPlayState),
    'paused',
  );
  await motionPage.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(
    await motionPage
      .locator('.hills-fallback')
      .evaluate((el) => getComputedStyle(el).animationName),
    'none',
  );
  assert.equal(
    await motionPage.evaluate(() => window.__mobileWebGLContexts),
    0,
    'No WebGL context on touch devices',
  );
  await motionPage.emulateMedia({ reducedMotion: 'no-preference' });
  await motionPage.setViewportSize({ width: 390, height: 430 });
  await motionPage.goto(`${base}/construction/`);
  await motionPage.waitForFunction(() =>
    [...document.querySelectorAll('.count-up')].every(
      (counter) => counter.dataset.countState === 'waiting',
    ),
  );
  const projectCounter = motionPage.locator('.count-up').first();
  await projectCounter.scrollIntoViewIfNeeded();
  await motionPage.waitForFunction(() => {
    const counter = document.querySelector('.count-up');
    const value = counter.querySelector('.count-up-number').textContent;
    return counter.dataset.countState === 'running' && value !== '0+' && value !== '35,000+';
  });
  await motionPage.waitForFunction(
    () => document.querySelector('.count-up').dataset.countState === 'complete',
  );
  assert.equal(await projectCounter.locator('.count-up-number').textContent(), '35,000+');
  const revenueCounter = motionPage.locator('.count-up').last();
  assert.equal(
    await revenueCounter.getAttribute('data-count-state'),
    'waiting',
    'Offscreen mobile revenue waits for its own visibility',
  );
  await revenueCounter.scrollIntoViewIfNeeded();
  await motionPage.waitForFunction(
    () => [...document.querySelectorAll('.count-up')].at(-1).dataset.countState === 'running',
  );
  await motionPage.emulateMedia({ reducedMotion: 'reduce' });
  await motionPage.waitForFunction(() =>
    [...document.querySelectorAll('.count-up')].every(
      (counter) => counter.dataset.countState === 'complete',
    ),
  );
  assert.equal(
    await revenueCounter.locator('.count-up-number').textContent(),
    'US$25M+',
    'Reduced motion finishes an active mobile count immediately',
  );
  await motionPage.setViewportSize({ width: 390, height: 844 });
  assert.deepEqual(
    await motionPage.evaluate(inspectLayout),
    [],
    'Animated figures remain within the mobile layout',
  );
  await motionPage.screenshot({ path: `${output}/yam-count-up-mobile.png` });
  await motionContext.close();
  console.log(
    `Verified ${checked} route/viewports in ${engine}, 44px controls, menu restoration, touch inquiry, focused fields, 200% content text, safe areas, user zoom and reduced/light motion.`,
  );
  await verifyYamMobileGallery(page, base, output);
  if (failures.length) console.error([...new Set(failures)].join('\n'));
  assert.deepEqual(failures, [], 'Unclipped mobile text and 44px primary touch targets');
  assert.deepEqual(runtimeErrors, [], 'Mobile runtime errors');
  await context.close();
} catch (error) {
  await page
    ?.screenshot({ path: `${output}/failure.png`, fullPage: true, scale: 'css' })
    .catch(() => {});
  throw error;
} finally {
  await browser?.close();
  server.kill();
}
