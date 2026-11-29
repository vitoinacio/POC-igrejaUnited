const fs = require('node:fs/promises');
const path = require('node:path');
const { createRequire } = require('node:module');
const { chromium } = createRequire(path.resolve(__dirname, '../../tmp/editorial-tools/qa.cjs'))('playwright');
(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    const metrics = [];
    await fs.mkdir(path.join(__dirname, 'before'), { recursive: true });
    for (const [width,height] of [[1440,900],[390,844],[320,720],[768,1024]]) {
      await page.setViewportSize({width,height});
      for (const route of (width===320||width===768 ? ['/'] : ['/','/sobre-nos','/unidades','/ugroups','/escolas','/eventos','/voluntariado'])) {
        await page.goto('http://127.0.0.1:3002'+route, {waitUntil:'networkidle'});
        await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
        await page.waitForTimeout(1200);
        const name=(route==='/'?'home':route.slice(1))+'-'+width;
        await page.screenshot({path:path.join(__dirname,'before',name+'.png'),fullPage:true});
        const geometry=await page.evaluate(()=>({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,boxes:Object.fromEntries(['.nav','.px-hero','.px-hero-copy','.px-worship','.px-closing','.footer'].map(selector=>{const element=document.querySelector(selector);if(!element)return[selector,null];const b=element.getBoundingClientRect();return[selector,{x:b.x,y:b.y,w:b.width,h:b.height}]}))}));
        metrics.push({route,viewport:{width,height},...geometry});
      }
    }
    await fs.writeFile(path.join(__dirname,'before','geometry.json'),JSON.stringify(metrics,null,2));
    console.log('Baseline: '+metrics.length+' captures saved.');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
