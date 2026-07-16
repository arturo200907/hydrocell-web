const puppeteer = require('puppeteer-core');

const urls = [
  'http://localhost:3000/',
  'http://localhost:3000/productos',
  'http://localhost:3000/jarra_de_agua_alca',
  'http://localhost:3000/hidrogenador_portati',
  'http://localhost:3000/quienes_somos',
  'http://localhost:3000/terapia_con_h',
  'http://localhost:3000/evidencia_cientifica',
];
const widths = [320, 390, 768, 1440, 2560];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: 'new',
    args: ['--disable-gpu'],
  });
  const page = await browser.newPage();
  let bad = 0;
  for (const url of urls) {
    for (const w of widths) {
      await page.setViewport({ width: w, height: 900 });
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await new Promise((r) => setTimeout(r, 800));
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      const iw = await page.evaluate(() => window.innerWidth);
      if (sw > iw) { console.log(`OVERFLOW ${url} @${w}: scrollWidth=${sw}`); bad++; }
    }
    console.log('ok', url);
  }
  console.log(bad === 0 ? 'ALL_CLEAN' : `${bad} overflow issues`);
  await browser.close();
})();
