// Captures the CURRENT Meme Capsule React UI (v3.9) in an isolated Playwright context.
// API responses are frozen to 3 reviewed memes from the public backend; external writes intercepted.
import { chromium } from 'playwright';
import { createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.dirname(fileURLToPath(import.meta.url));
const repo = path.dirname(out);
const assets = path.join(out, 'composition/assets');
const sources = JSON.parse(await readFile(path.join(assets, 'content/source.json'), 'utf8'));
let drop = 0;
const server = await createServer({ root: repo, server: { host: '127.0.0.1', port: 5185, strictPort: true }, clearScreen: false, logLevel: 'error' });
await server.listen();
const browser = await chromium.launch({ headless: true, channel: 'chrome' });
const context = await browser.newContext({ viewport: { width: 430, height: 900 }, deviceScaleFactor: 2 });
const page = await context.newPage();
const log = [];
const snap = async name => {
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(assets, `captures/${name}.png`), animations: 'disabled' });
  log.push(`captured ${name}`); console.log(`captured ${name}`);
};
const step = async (name, fn) => { try { await fn(); } catch (e) { log.push(`FAIL ${name}: ${e.message.split('\n')[0]}`); console.log(`FAIL ${name}`, e.message.split('\n')[0]); } };
await page.route('**/*', async route => {
  const url = route.request().url();
  if (route.request().method() !== 'GET') return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  if (url.includes('/api/random-meme') || url.includes('/api/daily-meme')) return route.fulfill({ json: { meme: sources[(drop++) % 2].source } });
  const image = sources.find(s => s.source.url === url);
  if (image) return route.fulfill({ contentType: 'image/jpeg', body: await readFile(path.join(assets, 'content', image.local)) });
  if (url.includes('meme-api.com') || url.includes('reddit')) return route.fulfill({ status: 503, body: '{}' });
  if (!url.startsWith('http://127.0.0.1')) return route.fulfill({ status: 204, body: '' });
  return route.continue();
});
await page.addInitScript(({ seeds }) => {
  localStorage.setItem('privacy_policy_agreed_version', '1.1');
  localStorage.setItem('has_seen_onboarding', 'true');
  localStorage.setItem('pref_prefetch_buffer', 'false');
  localStorage.setItem('pref_reddit_stream', 'false');
  localStorage.setItem('meme_capsule_user_dob', '1996-04-12'); localStorage.setItem('meme_capsule_dob_confirmed_at', new Date().toISOString()); localStorage.setItem('privacy_policy_agreed_at', new Date().toISOString()); localStorage.setItem('streak_count', '7'); localStorage.setItem('streak_last_date', new Date().toDateString()); localStorage.setItem('meme_capsule_rating_completed', 'true');
  if (!localStorage.getItem('meme_favorites')) localStorage.setItem('meme_favorites', JSON.stringify(seeds.map((s, i) => ({
    id: s.id, url: s.url, title: s.title, author: s.rights_note, source: 'Meme Capsule', mediaType: 'image', savedAt: i + 1,
  }))));
}, { seeds: sources.map(s => s.source) });
try {
  await page.goto('http://127.0.0.1:5185/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await snap('home');
  const nav = async i => { await page.mouse.click([65, 165, 265, 363][i], 862); await page.waitForTimeout(900); };
  await step('vault', async () => {
    await nav(1); await page.waitForTimeout(1800);
    log.push('vault dbg: ' + JSON.stringify(await page.evaluate(() => { const els=[...document.querySelectorAll('img')].map(i=>{const r=i.getBoundingClientRect();return [i.src.slice(-20),Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height), getComputedStyle(i).visibility]}); return {scrollY: window.scrollY, h: document.body.scrollHeight, els}; })));
    await page.screenshot({ path: path.join(assets, 'captures/vault-full.png'), fullPage: true });
    await snap('vault');
    log.push('vault buttons: ' + JSON.stringify((await page.getByRole('button').allTextContents()).slice(0, 40)));
  });
  await step('vault-preview', async () => {
    const tile = page.locator('img').filter({ visible: true }).nth(1);
    await tile.click({ timeout: 4000 }).catch(async () => { await page.mouse.click(110, 300); });
    await page.waitForTimeout(800);
    await snap('vault-preview');
    await page.mouse.click(215, 450); await page.waitForTimeout(700); await snap('vault-preview-tap');
    await page.keyboard.press('Escape'); await page.waitForTimeout(400); await page.getByRole('button', { name: '✕', exact: true }).last().click({ timeout: 1500 }).catch(() => {}); await nav(0);
    log.push('vault buttons: ' + JSON.stringify((await page.getByRole('button').allTextContents()).slice(0, 40)));
  });
  await step('hit', async () => {
    await page.getByRole('button', { name: 'HIT ME', exact: true }).first().click({ timeout: 8000 });
    await page.waitForTimeout(250); await page.screenshot({ path: path.join(assets, 'captures/decrypt.png') });
    await page.locator('#ctaRow').waitFor({ timeout: 30000 });
  });
  await snap('drop');
  await step('reactions', async () => {
    const btns = await page.locator('#ctaRow button').allTextContents(); log.push('cta: ' + JSON.stringify(btns));
    const react = page.locator('#ctaRow button').filter({ hasText: /REACT|LIKE/i }).first();
    await react.click({ timeout: 4000 });
    await page.waitForTimeout(500);
    if (!(await page.getByTitle('Add Custom Emoji').count())) { await react.click({ timeout: 4000, delay: 700 }).catch(() => {}); }
    await snap('reactions');
    await page.keyboard.press('Escape'); await page.mouse.click(215, 120); await page.waitForTimeout(400);
  });
  await step('share', async () => {
    const share = page.locator('#ctaRow button').filter({ hasText: /SHARE/i }).first();
    if (await share.count()) await share.click({ timeout: 4000 });
    else { await page.getByRole('button', { name: 'More Options', exact: true }).click(); await page.locator('#moreMenu').getByRole('button', { name: /SHARE/ }).click(); }
    await snap('share');
    await page.getByRole('button', { name: '✕', exact: true }).last().click({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(600);
  });
  await step('boards', async () => {
    await page.getByRole('button', { name: '✕', exact: true }).last().click({ timeout: 1500 }).catch(() => {});
    await nav(2);
    await page.getByRole('button', { name: /NEW BOARD|CREATE FIRST BOARD/ }).first().click({ timeout: 4000 });
    await page.getByPlaceholder(/E\.G\./).fill('3 AM THOUGHTS');
    await page.locator('form button[type="submit"]').click();
    await page.waitForTimeout(600);
    await nav(0); await page.waitForTimeout(800);
    await page.locator('#ctaRow button').filter({ hasText: /PIN/ }).first().click({ timeout: 4000 });
    await page.waitForTimeout(900); await snap('pin-sheet');
    await page.getByRole('button', { name: /3 AM THOUGHTS/ }).last().click({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(800);
    await nav(2); await page.waitForTimeout(1200);
    await page.getByRole('button', { name: /3 AM THOUGHTS/ }).first().click({ timeout: 3000 }).catch(() => {});
    await snap('boards');
  });
  await step('store', async () => {
    await page.getByRole('button', { name: 'STORE' }).first().click({ timeout: 4000 });
    await snap('store');
  });
} finally {
  log.push('buttons: ' + JSON.stringify((await page.getByRole('button').allTextContents()).slice(0, 60)));
  await writeFile(path.join(out, 'capture-evidence.json'), JSON.stringify({ viewport: '430x900@2x', log }, null, 2));
  await browser.close();
  await server.close();
}
