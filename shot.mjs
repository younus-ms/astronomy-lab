// لقطة شاشة لمحطة واحدة: node shot.mjs <num> <lang> <outfile>
import puppeteer from 'puppeteer-core';
const [num, lang, out, setv] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  headless: 'new'
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 1220, deviceScaleFactor: 1.5 });
const errs = [];
page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
await page.goto('file://' + process.cwd() + '/Astronomy-Lab.html?lang=' + lang + '#/s' + num, { waitUntil: 'load' });
if (setv) { await page.evaluate(v => { const i = document.querySelector('.panel input[type=range]'); if (i) { i.value = v; i.dispatchEvent(new Event('input', {bubbles:true})); } }, setv); }
await new Promise(r => setTimeout(r, 700));
await page.screenshot({ path: out, fullPage: false });
console.log('errors:', JSON.stringify(errs));
await browser.close();
