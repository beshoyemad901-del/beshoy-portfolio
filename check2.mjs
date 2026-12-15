import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--hide-scrollbars','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle2' });
await new Promise(r => setTimeout(r, 2000));
await p.evaluate(() => document.getElementById('videos').scrollIntoView({behavior:'instant'}));
await new Promise(r => setTimeout(r, 1200));
await p.click('.video');
await new Promise(r => setTimeout(r, 1600));
await p.screenshot({ path: '/tmp/pf/shots/w-video.png' });
await p.keyboard.press('Escape');
await p.evaluate(() => document.getElementById('experience').scrollIntoView({behavior:'instant'}));
await new Promise(r => setTimeout(r, 1200));
await p.evaluate(() => window.scrollBy(0, 200));
await new Promise(r => setTimeout(r, 900));
await p.screenshot({ path: '/tmp/pf/shots/w-experience.png' });
await p.close();

const m = await b.newPage();
await m.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await m.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle2' });
await new Promise(r => setTimeout(r, 2000));
for (const [name, id] of [['cases','cases'],['hooks','writing'],['experience','experience']]) {
  await m.evaluate((s) => document.getElementById(s).scrollIntoView({behavior:'instant'}), id);
  await new Promise(r => setTimeout(r, 1300));
  await m.screenshot({ path: `/tmp/pf/shots/w-m-${name}.png` });
}
await m.close();
await b.close();
console.log('ok');
