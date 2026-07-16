const puppeteer = require('puppeteer-core');
const path = require('path');

const outDir = process.argv[2];
const pages = [
  ['home', 'http://localhost:3000/'],
  ['productos', 'http://localhost:3000/productos'],
  ['pdp-hidrogenador', 'http://localhost:3000/hidrogenador_agua'],
  ['pdp-jarra', 'http://localhost:3000/jarra_de_agua_alca'],
  ['quienes', 'http://localhost:3000/quienes_somos'],
  ['terapia', 'http://localhost:3000/terapia_con_h'],
  ['evidencia', 'http://localhost:3000/evidencia_cientifica'],
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: 'new',
    args: ['--disable-gpu'],
  });

  for (const [name, url] of pages) {
    for (const [suffix, vw, vh] of [['m', 390, 844], ['d', 1440, 900]]) {
      const page = await browser.newPage();
      await page.setViewport({ width: vw, height: vh });
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
      // espera hidratación antes de scrollear (los reveals dependen de IO)
      await new Promise((r) => setTimeout(r, 1800));
      await page.evaluate(async () => {
        await new Promise((resolve) => {
          let y = 0;
          const step = () => {
            y += 500;
            window.scrollTo(0, y);
            if (y < document.body.scrollHeight) setTimeout(step, 120);
            else setTimeout(resolve, 900);
          };
          step();
        });
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise((r) => setTimeout(r, 700));
      await page.screenshot({ path: path.join(outDir, `${name}-${suffix}.png`), fullPage: true });
      await page.close();
      console.log('shot', name, suffix);
    }
  }
  await browser.close();
})();
