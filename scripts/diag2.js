const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: 'new',
    args: ['--disable-gpu'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1500));

  // scroll a la sección de productos y espera
  await page.evaluate(() => document.querySelector('#productos')?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 1500));

  const info = await page.evaluate(() => {
    const card = document.querySelector('#productos article');
    const group = card?.closest('[style]') || card?.parentElement;
    const st = card ? getComputedStyle(card.parentElement) : null;
    const h1 = document.querySelector('h1');
    return {
      hydrated: !!window.next || document.querySelectorAll('script').length,
      cards: document.querySelectorAll('#productos article').length,
      cardParentOpacity: st ? st.opacity : null,
      cardParentTransform: st ? st.transform : null,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      h1Opacity: h1 ? getComputedStyle(h1.parentElement).opacity : null,
    };
  });
  console.log(JSON.stringify(info, null, 1));
  await browser.close();
})();
