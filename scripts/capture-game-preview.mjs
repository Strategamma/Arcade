import { chromium } from "playwright";
import fs from "node:fs/promises";
const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const dir='preview-captures';
await fs.mkdir(dir,{recursive:true});
const base='https://strategamma.github.io/Ember-Pact/';
async function shot(page,name) {
  await page.waitForTimeout(900);
  const file=dir+'/'+name+'.jpg';
  await page.screenshot({path:file,type:'jpeg',quality:83,animations:'disabled'});
  const encoded=(await fs.readFile(file)).toString('base64');
  console.log('PREVIEW_START '+name);
  for(let i=0;i<encoded.length;i+=4000) console.log('PREVIEW_DATA '+encoded.slice(i,i+4000));
  console.log('PREVIEW_END '+name);
}
try {
  for(const [name,viewport] of [['desktop',{width:1280,height:720}],['mobile',{width:390,height:844}]]) {
    const page=await browser.newPage({viewport,deviceScaleFactor:1,reducedMotion:'reduce',hasTouch:name==='mobile'});
    page.setDefaultTimeout(30000);
    await page.goto(base+'#play',{waitUntil:'domcontentloaded'});
    await page.locator('#play-local').click();
    await page.locator('#duel-red').fill('Ash');
    await page.locator('#duel-blue').fill('Frost');
    await page.locator('#start-duel').click();
    await page.locator('#roll').click();
    await page.locator('#lock').waitFor();
    await shot(page,name+'-split');
    if(name==='desktop') {
      await page.locator('#lock').click();
      if(await page.locator('#accept-choice').isVisible()) await page.locator('#accept-choice').click();
      await page.locator('[data-pool="0"]').click();
      await page.locator('#choose').click();
      await page.locator('#action-area [data-item]:enabled').first().waitFor();
      await shot(page,'desktop-turn');
    }
    await page.close();
  }
} finally {await browser.close();}
