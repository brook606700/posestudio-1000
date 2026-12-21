import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = process.env.SITE_URL || 'https://brook606700.github.io/posestudio-1000/';
const OUT = 'store_assets/store_screenshots';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 540, height: 960 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'zh-TW'
});
const page = await context.newPage();
page.setDefaultTimeout(30000);

async function waitImages(ms = 4000) {
  await page.evaluate(async (timeout) => {
    const inView = [...document.querySelectorAll('img')].filter(i => {
      const r = i.getBoundingClientRect();
      return i.offsetParent !== null && r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
    });
    await Promise.race([
      Promise.all(inView.map(i => (i.complete && i.naturalWidth > 0) ? Promise.resolve() : new Promise(r => { i.onload = i.onerror = r; }))),
      new Promise(r => setTimeout(r, timeout))
    ]);
  }, ms);
  await page.waitForTimeout(700);
}

await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('#photoGrid .card img');
await waitImages();

await page.screenshot({ path: `${OUT}/screenshot_01_explore.png` });

await page.click('#photoGrid .card');
await page.waitForSelector('#lightboxModal.open');
await waitImages();
await page.screenshot({ path: `${OUT}/screenshot_02_pose_detail.png` });
await page.click('#mClose');

await page.click('.tab-btn[data-tab="scenes"]');
await page.waitForSelector('#tab-scenes.active #sceneGroupsContainer .scene-tile');
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/screenshot_03_scenes.png` });

await page.click('.tab-btn[data-tab="shuffle"]');
await page.click('#drawCardsBtn');
await page.waitForSelector('#shuffleGrid .card');
await waitImages();
await page.screenshot({ path: `${OUT}/screenshot_04_shuffle.png` });

await browser.close();
console.log('4 store screenshots saved to ' + OUT);
