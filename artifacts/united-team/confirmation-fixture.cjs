// Visual fixture only. It neither requests a recovery nor changes the application route.
const fs = require('node:fs');
const path = require('node:path');
const {createRequire} = require('node:module');
const root = process.cwd();
const app = createRequire(path.join(root,'package.json'));
const qa = createRequire(path.join(root,'tmp/editorial-tools/qa.cjs'));
const ts = app('typescript');
const React = app('react');
const {renderToStaticMarkup} = app('react-dom/server');
const {chromium} = qa('playwright');
const modules = new Map();
function load(filename) {
  if(modules.has(filename)) return modules.get(filename);
  const js = ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true,target:ts.ScriptTarget.ES2020}}).outputText;
  const module = {exports:{}};
  const localRequire = name => {
    if(name==='next/link') return {__esModule:true,default:({href,children,...props})=>React.createElement('a',{href,...props},children)};
    if(name.startsWith('@/')) {
      const target = path.join(root,'src',name.slice(2));
      for(const extension of ['.tsx','.ts']) if(fs.existsSync(target+extension)) return load(target+extension);
    }
    return app(name);
  };
  new Function('require','module','exports',js)(localRequire,module,module.exports);
  modules.set(filename,module.exports);
  return module.exports;
}
async function run() {
  const {RecoverySuccess} = load(path.join(root,'src/app/(public)/(auth)/recuperar-senha/components/RecoverySuccess.tsx'));
  const html = renderToStaticMarkup(React.createElement(RecoverySuccess,{onReset:()=>{}}));
  const checks = [{name:'Neutral confirmation copy',passed:html.includes('Se houver uma conta vinculada')},{name:'No account enumeration',passed:!html.includes('qa@example.com')},{name:'Spam guidance',passed:html.includes('caixa de spam')}];
  fs.writeFileSync(path.join(__dirname,'confirmation-fixture.html'),html);
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
  for(const [width,height] of [[1440,810],[390,844]]) {
    const context = await browser.newContext({viewport:{width,height},isMobile:width<768,reducedMotion:'reduce'});
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:3003/recuperar-senha');
    await page.evaluate(async html=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode().catch(()=>{})));document.querySelector('#united-team-form').innerHTML=html},html);
    const metrics = await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,title:document.querySelector('h1').textContent,actions:[...document.querySelectorAll('section button,section a')].map(el=>el.getBoundingClientRect().height)}));
    checks.push({name:`${width}: confirmation layout`,passed:!metrics.overflow&&metrics.title==='Confira seu e-mail.'&&metrics.actions.every(height=>height>=44),metrics});
    await page.screenshot({path:path.join(__dirname,`confirmation-fixture-${width}x${height}.png`),fullPage:true});
    await context.close();
  }
  fs.writeFileSync(path.join(__dirname,'confirmation-fixture-results.json'),JSON.stringify({note:'Static rendering of the production component; no endpoint call or successful recovery is simulated in the application.',checks},null,2));
  console.log(JSON.stringify(checks));
  await browser.close();
}
run().catch(error=>{console.error(error);process.exit(1)});
