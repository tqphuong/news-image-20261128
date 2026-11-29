// Rebuild entry.png from frontpage.html (needs puppeteer-core and a Chrome
// binary; set CHROME to the binary's path). The page is exactly 1024x1024,
// so a deviceScaleFactor-1 screenshot is the finished picture.
import puppeteer from 'puppeteer-core';

const exe = process.env.CHROME ?? (process.env.HOME + '/.cache/puppeteer/chrome/linux-158.0.8127.88/chrome-linux64/chrome');
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--no-sandbox', '--force-color-profile=srgb'] });
const page = await browser.newPage();
await page.setViewport({ width: 1024, height: 1024, deviceScaleFactor: 1 });
await page.goto(new URL('./frontpage.html', import.meta.url), { waitUntil: 'networkidle0' });
await page.screenshot({ path: new URL('./entry.png', import.meta.url).pathname, type: 'png' });
await browser.close();
console.log('entry.png rebuilt from frontpage.html');
