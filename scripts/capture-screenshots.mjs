/**
 * One-time script: capture desktop screenshots of project websites.
 * Run: node scripts/capture-screenshots.mjs
 * Requires: npm install puppeteer
 */
import puppeteer from 'puppeteer';
import { mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, '..', 'public', 'projects');
const VIEWPORT = { width: 1280, height: 800 };

const SITES = [
  { url: 'https://etl.co.il/', name: 'etl' },
  { url: 'https://dekeltours.com/', name: 'dekeltours' },
  { url: 'https://www.plasgad.com/he/', name: 'plasgad' },
  { url: 'https://www.fattalgifts.co.il/', name: 'fattalgifts' },
];

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

try {
  const page = await browser.newPage();
  await page.setViewport(VIEWPORT);
  await page.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  );

  for (const { url, name } of SITES) {
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 1500));
      const path = join(OUT_DIR, `${name}.png`);
      await page.screenshot({ path, fullPage: false });
      console.log('Saved:', path);
    } catch (e) {
      console.error(`Failed ${name} (${url}):`, e.message);
    }
  }
} finally {
  await browser.close();
}

console.log('Done.');
