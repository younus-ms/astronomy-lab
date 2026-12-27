// فحص آلي لكل المحطات: يفتح كل محطة في متصفح حقيقي ويتأكد من:
//   - عدم وجود أخطاء في الـ console،
//   - وجود canvas بأبعاد حقيقية،
//   - أن كل بطاقات الأرقام مملوءة (لا «—»)،
//   - أن سطر الخلاصة غير فارغ.
import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'], headless: 'new'
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 1000 });
const errs = [];
page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
await page.goto('file://' + process.cwd() + '/Astronomy-Lab.html?lang=ar', { waitUntil: 'load' });
const total = await page.evaluate(() => LAB.stations.length);
const bad = [];
for (let n = 1; n <= total; n++) {
  errs.length = 0;
  await page.evaluate(k => { location.hash = '#/s' + k; }, n);
  await new Promise(r => setTimeout(r, 260));
  const info = await page.evaluate(() => {
    const cv = document.querySelector('.stage canvas');
    const mets = [...document.querySelectorAll('.metric .m-num')].map(e => e.textContent.trim());
    const tk = document.querySelector('.takeaway .tx');
    return {
      cv: cv ? cv.width : 0,
      empty: mets.filter(x => !x || x === '—').length,
      n: mets.length,
      tk: tk ? tk.textContent.trim().length : 0,
      fail: /لم تُحمّل|failed to load/.test(document.querySelector('.stage').innerHTML)
    };
  });
  if (errs.length || !info.cv || info.empty || !info.n || !info.tk || info.fail)
    bad.push({ n, ...info, errs: errs.slice(0, 2) });
}
console.log('stations:', total, '| problems:', bad.length);
if (bad.length) console.log(JSON.stringify(bad, null, 1));
await browser.close();
