const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: 'new',
    args: ['--disable-gpu'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  await page.goto(process.argv[2] || 'http://localhost:3000/', { waitUntil: 'networkidle0', timeout: 60000 });
  const result = await page.evaluate(() => {
    const doc = document.documentElement;
    const out = {
      viewport: window.innerWidth,
      scrollWidth: doc.scrollWidth,
      overflowers: [],
    };
    if (doc.scrollWidth > window.innerWidth) {
      document.querySelectorAll('*').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.right > window.innerWidth + 1 || r.left < -1) {
          const cls = (typeof el.className === 'string' ? el.className : '').slice(0, 100);
          out.overflowers.push(`${el.tagName}.${cls} | left=${Math.round(r.left)} right=${Math.round(r.right)} w=${Math.round(r.width)}`);
        }
      });
    }
    return out;
  });
  console.log(JSON.stringify(result, null, 1).slice(0, 4000));
  await browser.close();
})();
