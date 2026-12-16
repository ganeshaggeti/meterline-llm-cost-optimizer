import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const baseURL = process.env.DEMO_URL || 'https://meterline-llm-cost-optimizer-lilac.vercel.app/';
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({ headless: true });
const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, recordVideo: { dir: 'artifacts', size: { width: 1440, height: 1000 } } });
const page = await desktop.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const response = await page.goto(baseURL, { waitUntil: 'networkidle', timeout: 90000 });
if (!response || !response.ok()) throw new Error(`Live app returned ${response?.status() ?? 'no response'}`);
await page.screenshot({ path: 'artifacts/meterline-desktop.png', fullPage: true });
await page.waitForTimeout(1200);
await page.mouse.wheel(0, 850);
await page.waitForTimeout(900);
await page.mouse.wheel(0, 850);
await page.waitForTimeout(900);
await desktop.close();

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const mobilePage = await mobile.newPage();
const mobileResponse = await mobilePage.goto(baseURL, { waitUntil: 'networkidle', timeout: 90000 });
if (!mobileResponse || !mobileResponse.ok()) throw new Error('Mobile page failed to load');
await mobilePage.screenshot({ path: 'artifacts/meterline-mobile.png', fullPage: true });
await mobile.close();
await browser.close();
if (errors.length) throw new Error('Browser errors: ' + errors.join('; '));
console.log('Captured genuine production screenshots and browser demo video.');
