const { createRequire } = require('node:module');
const fs = require('node:fs/promises');
const path = require('node:path');
const req = createRequire(path.join(process.cwd(), 'tmp/editorial-tools/qa.cjs'));
const { chromium } = req('playwright');
const base = 'http://127.0.0.1:3003';
const output = __dirname;
const checks = [];
const layouts = [];
const pageErrors = [];
const sizes = [[320,568],[360,800],[390,844],[430,932],[768,1024],[1024,768],[1280,720],[1440,810],[1440,900],[1920,1080]];
const check = (name, passed, details) => checks.push({name, passed:!!passed, ...(details === undefined ? {} : {details})});
const settle = async page => page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].filter(image => image.complete || image.loading !== 'lazy').map(image => image.decode().catch(() => {})));
  await Promise.all(document.getAnimations().filter(animation => animation.playState !== 'paused' && animation.effect?.getComputedTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => {})));
});
const monitor = page => page.on('pageerror', error => pageErrors.push(error.message));

async function run() {
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
  for (const [width,height] of sizes) {
    const context = await browser.newContext({viewport:{width,height},isMobile:width<768,reducedMotion:'reduce'});
    const page = await context.newPage(); monitor(page);
    for (const route of ['login','recuperar-senha']) {
      const response = await page.goto(`${base}/${route}`); await settle(page);
      const metrics = await page.evaluate(() => {
        const rect = selector => document.querySelector(selector).getBoundingClientRect().toJSON();
        const input = document.querySelector('input[type=email]');
        const photo = document.querySelector('[data-auth-photo] img');
        const heading = document.querySelector('h1');
        const gold = document.querySelector('path[d^="M180"]');
        const goldMatrix = gold.getScreenCTM();
        const goldBottom = Math.max(...Array.from({length:101},(_,index)=>gold.getPointAtLength(gold.getTotalLength()*index/100).matrixTransform(goldMatrix).y));
        return {
          clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,
          scrollHeight:document.documentElement.scrollHeight,innerHeight,
          form:rect('[data-auth-form]'),root:rect('[data-auth-shell]'),footer:rect('footer'),aside:rect('aside'),verse:rect('blockquote'),
          input:input.getBoundingClientRect().toJSON(),inputFont:getComputedStyle(input).fontSize,
          title:heading.textContent,titleSize:parseFloat(getComputedStyle(heading).fontSize),titleFont:getComputedStyle(heading).fontFamily,
          photoLoaded:photo.complete&&photo.naturalWidth>0,photoFilter:getComputedStyle(photo).filter,
          verseText:document.querySelector('blockquote p').textContent,
          method:document.querySelector('form').method,
          goldBottom,narrativeTop:document.querySelector('[data-auth-headline] p').getBoundingClientRect().top,
          actions:[...document.querySelectorAll('section button,section a,section label:has(input[type=checkbox])')].map(el=>({name:el.textContent.trim()||el.getAttribute('aria-label'),rect:el.getBoundingClientRect().toJSON()})),
        };
      });
      const key = `${route} ${width}x${height}`;
      layouts.push({route,width,height,...metrics});
      check(`${key}: HTTP`,response.status()===200);
      check(`${key}: no horizontal overflow`,metrics.scrollWidth<=metrics.clientWidth+1,metrics.scrollWidth);
      check(`${key}: complete photo without filter`,metrics.photoLoaded&&metrics.photoFilter==='none');
      check(`${key}: input size and type`,metrics.input.height>=48&&metrics.input.height<=52&&metrics.inputFont==='16px');
      check(`${key}: Times editorial`,metrics.titleFont.includes('Times New Roman'));
      check(`${key}: title scale`,width>=1100?metrics.titleSize>=38&&metrics.titleSize<=48:metrics.titleSize>=30&&metrics.titleSize<=34,metrics.titleSize);
      check(`${key}: form in document`,metrics.form.x>=0&&metrics.form.right<=metrics.clientWidth+1&&metrics.form.bottom<=metrics.footer.top+1);
      check(`${key}: form width`,width<1100||metrics.form.width>=340,metrics.form.width);
      check(`${key}: footer ends page`,Math.abs(metrics.footer.bottom-metrics.scrollHeight)<=2,{bottom:metrics.footer.bottom,height:metrics.scrollHeight});
      check(`${key}: touch targets`,metrics.actions.every(action=>action.rect.height>=44),metrics.actions);
      check(`${key}: safe non-JS method`,metrics.method==='post');
      check(`${key}: gold stays above narrative`,metrics.goldBottom<metrics.narrativeTop-4,{goldBottom:metrics.goldBottom,narrativeTop:metrics.narrativeTop});
      check(`${key}: verse is complete`,metrics.verseText.endsWith('em suas múltiplas formas.'));
      if(width<1100) check(`${key}: verse inside panel`,metrics.verse.bottom<=metrics.aside.bottom);
      if(width===1440&&height>=810) check(`${key}: no unnecessary desktop scroll`,metrics.scrollHeight<=height+1,metrics.scrollHeight);
      await page.screenshot({path:path.join(output,`${route}-${width}x${height}.png`),fullPage:true});
    }
    await context.close();
    console.log(`Layouts: ${width}x${height}`);
  }

  const context = await browser.newContext({viewport:{width:1440,height:810},reducedMotion:'reduce'});
  const page = await context.newPage(); monitor(page);
  const posts = []; page.on('request', request => {if(request.method()==='POST') posts.push(request.url())});
  await page.goto(`${base}/login`); await settle(page);
  await page.getByRole('button',{name:'Entrar',exact:true}).click();
  await page.getByText('Informe seu e-mail.',{exact:true}).waitFor();
  check('Login empty: e-mail and password errors',await page.getByText('Informe sua senha.',{exact:true}).isVisible());
  check('Login empty: focus and associations',await page.evaluate(()=>document.activeElement.id==='login-email'&&document.querySelector('#login-email').getAttribute('aria-describedby')==='login-email-error'&&document.querySelector('#login-password').getAttribute('aria-invalid')==='true'));
  await page.screenshot({path:path.join(output,'login-validation.png'),fullPage:true});
  await page.getByLabel('E-mail',{exact:true}).fill('invalid-email');
  await page.getByRole('button',{name:'Entrar',exact:true}).click();
  await page.getByText('Informe um e-mail válido.',{exact:true}).waitFor();
  check('Login malformed: stays on login',new URL(page.url()).pathname==='/login');
  await page.getByLabel('E-mail',{exact:true}).fill('qa@example.com');
  await page.getByLabel('Senha',{exact:true}).fill('Senha-QA-123!');
  const passwordBefore = await page.getByLabel('Senha',{exact:true}).boundingBox();
  await page.getByRole('button',{name:'Mostrar senha',exact:true}).click();
  check('Password reveal: type and retained value',await page.getByLabel('Senha',{exact:true}).getAttribute('type')==='text'&&await page.getByLabel('Senha',{exact:true}).inputValue()==='Senha-QA-123!');
  await page.getByRole('button',{name:'Ocultar senha',exact:true}).click();
  const passwordAfter = await page.getByLabel('Senha',{exact:true}).boundingBox();
  check('Password hide: stable size and value',await page.getByLabel('Senha',{exact:true}).getAttribute('type')==='password'&&passwordBefore.width===passwordAfter.width&&passwordBefore.height===passwordAfter.height);
  check('Autofill semantics',await page.getByLabel('E-mail',{exact:true}).getAttribute('autocomplete')==='username'&&await page.getByLabel('Senha',{exact:true}).getAttribute('autocomplete')==='current-password');
  await page.getByLabel('Lembrar-me').check();
  check('Remember checkbox works',await page.getByLabel('Lembrar-me').isChecked());
  check('No credential persistence',await page.evaluate(()=>![...Object.values(localStorage),...Object.values(sessionStorage)].some(value=>String(value).includes('Senha-QA-123!'))));
  await page.evaluate(()=>{document.querySelector('[data-auth-shell]').dataset.qaPersistent='same';document.querySelector('[data-auth-photo]').dataset.qaPersistent='same'});
  await page.getByRole('link',{name:'Esqueci minha senha',exact:true}).click();
  await page.getByRole('heading',{name:'Recuperar senha',exact:true}).waitFor();
  check('Recovery navigation: persistent shell and photo',await page.evaluate(()=>document.querySelector('[data-auth-shell]').dataset.qaPersistent==='same'&&document.querySelector('[data-auth-photo]').dataset.qaPersistent==='same'));
  check('Recovery links do not send',posts.length===0);
  await page.getByRole('button',{name:'Enviar link de recuperação',exact:true}).click();
  await page.getByText('Informe seu e-mail.',{exact:true}).waitFor();
  check('Recovery empty: focus',await page.getByLabel('E-mail',{exact:true}).evaluate(el=>el===document.activeElement));
  await page.getByLabel('E-mail',{exact:true}).fill('invalid');
  await page.getByRole('button',{name:'Enviar link de recuperação',exact:true}).click();
  await page.getByText('Informe um e-mail válido.',{exact:true}).waitFor();
  check('Recovery malformed is rejected',await page.getByLabel('E-mail',{exact:true}).getAttribute('aria-invalid')==='true');
  await page.getByLabel('E-mail',{exact:true}).fill('qa@example.com');
  await page.getByRole('button',{name:'Enviar link de recuperação',exact:true}).click();
  await page.locator('form [role=alert]').waitFor();
  check('Recovery unavailable: honest feedback',await page.locator('form [role=alert]').innerText().then(text=>text.includes('Nenhum e-mail foi enviado.')));
  check('Recovery unavailable: no success and no request',await page.getByRole('heading',{name:'Confira seu e-mail.'}).count()===0&&posts.length===0);
  await page.screenshot({path:path.join(output,'recovery-unavailable-desktop.png'),fullPage:true});
  await page.getByRole('link',{name:'Voltar para o login',exact:true}).click();
  await page.getByRole('heading',{name:'Acesse o United Team',exact:true}).waitFor();
  check('Back to login: password cleared',await page.getByLabel('Senha',{exact:true}).inputValue()==='');
  await page.getByRole('link',{name:'Solicitar link de recuperação',exact:true}).click();
  await page.getByRole('heading',{name:'Recuperar senha',exact:true}).waitFor();
  check('Second recovery link uses same route',new URL(page.url()).pathname==='/recuperar-senha');
  await page.goBack(); await page.getByRole('heading',{name:'Acesse o United Team',exact:true}).waitFor();
  check('Browser back keeps shell',await page.locator('[data-auth-shell]').getAttribute('data-qa-persistent')==='same');
  check('Reduced motion includes scroll',await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior==='auto'));
  await page.goto(`${base}/login`); await page.keyboard.press('Tab');
  check('Keyboard skip is first focus',await page.getByRole('link',{name:'Pular para o formulário',exact:true}).evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Enter');
  check('Skip focuses form region',await page.evaluate(()=>document.activeElement.id==='united-team-form'));
  console.log('Form validation and navigation completed');

  await page.goto(`${base}/`); await settle(page);
  const before = JSON.parse(await fs.readFile(path.join(output,'home-baseline.json'),'utf8'));
  check('Home main content preserved',await page.locator('main').textContent()===before.text);
  check('Public entry renamed',await page.getByRole('link',{name:'United Team',exact:true}).getAttribute('href')==='/login');
  await page.screenshot({path:path.join(output,'home-after-desktop.png'),fullPage:true});
  await context.close();
  console.log('Home regression completed');

  // Hold the real route response to observe navigation loading, without changing application timing.
  const pendingContext = await browser.newContext({viewport:{width:1440,height:810},reducedMotion:'reduce'});
  const pendingPage = await pendingContext.newPage(); monitor(pendingPage);
  let release; const gate = new Promise(resolve=>{release=resolve}); let navigationRequests=0;
  await pendingContext.route('**/dashboard?**',async route=>{navigationRequests++;await gate;await route.continue()});
  await pendingPage.goto(`${base}/login`); await settle(pendingPage);
  await pendingPage.getByLabel('E-mail',{exact:true}).fill('qa@example.com');
  await pendingPage.getByLabel('Senha',{exact:true}).fill('Senha-QA-123!');
  await pendingPage.getByRole('button',{name:'Entrar',exact:true}).click();
  await pendingPage.getByRole('button',{name:'Entrando...',exact:true}).waitFor();
  check('Login real navigation: loading and duplicate prevention',await pendingPage.getByRole('button',{name:'Entrando...',exact:true}).isDisabled()&&navigationRequests===1);
  await pendingPage.screenshot({path:path.join(output,'login-navigation-loading.png'),fullPage:true});
  release(); await pendingPage.waitForURL('**/dashboard');
  check('Existing demonstration destination preserved',new URL(pendingPage.url()).pathname==='/dashboard');
  await pendingContext.close();
  console.log('Navigation loading completed');

  const motionContext = await browser.newContext({viewport:{width:1440,height:810},reducedMotion:'no-preference'});
  await motionContext.addInitScript(()=>{
    window.authAnimations=[]; const original=Element.prototype.animate;
    Element.prototype.animate=function(keyframes,options){window.authAnimations.push({target:this.hasAttribute('data-auth-photo')?'photo':this.hasAttribute('data-auth-headline')?'headline':this.hasAttribute('data-auth-verse')?'verse':'form',options,keyframes});return original.call(this,keyframes,options)};
  });
  const motionPage = await motionContext.newPage(); monitor(motionPage);
  await motionPage.goto(`${base}/login`);
  await motionPage.waitForFunction(()=>window.authAnimations.length===4); await settle(motionPage);
  const entry = await motionPage.evaluate(()=>window.authAnimations);
  check('Entry motion: 4 bounded animations',entry.length===4&&entry.every(a=>a.options.duration>=300&&a.options.duration<=450));
  await motionPage.getByRole('link',{name:'Esqueci minha senha',exact:true}).click();
  await motionPage.waitForFunction(()=>window.authAnimations.length===5);
  const motion = await motionPage.evaluate(()=>window.authAnimations);
  check('Route motion: only form at 200ms',motion[4].target==='form'&&motion[4].options.duration===200&&motion.filter(a=>a.target==='photo').length===1);
  await motionPage.evaluate(()=>{localStorage.setItem('united-reduced-motion','true');window.dispatchEvent(new Event('united-motion-change'))});
  await motionPage.waitForFunction(()=>document.querySelector('[data-auth-shell]').dataset.reducedMotion==='true');
  check('Manual reduced preference stops motion and scroll',await motionPage.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length===0&&getComputedStyle(document.documentElement).scrollBehavior==='auto'));
  await motionContext.close();
  console.log('Motion completed');

  const mobile = await browser.newContext({viewport:{width:320,height:360},isMobile:true,reducedMotion:'reduce'});
  const mobilePage = await mobile.newPage(); monitor(mobilePage);
  await mobilePage.goto(`${base}/login`); await settle(mobilePage);
  await mobilePage.getByLabel('Senha',{exact:true}).focus();
  await mobilePage.getByRole('button',{name:'Entrar',exact:true}).scrollIntoViewIfNeeded();
  check('Reduced viewport: submit reachable',await mobilePage.getByRole('button',{name:'Entrar',exact:true}).isVisible());
  await mobilePage.getByRole('link',{name:'Solicitar link de recuperação',exact:true}).click();
  await mobilePage.getByRole('heading',{name:'Recuperar senha',exact:true}).waitFor();
  check('Reduced viewport: recovery click after empty focused field',new URL(mobilePage.url()).pathname==='/recuperar-senha');
  await mobilePage.getByLabel('E-mail',{exact:true}).fill('qa@example.com');
  await mobilePage.getByRole('button',{name:'Enviar link de recuperação',exact:true}).click();
  await mobilePage.locator('form [role=alert]').waitFor();
  check('Mobile unavailable: no overflow',await mobilePage.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));
  await mobilePage.setViewportSize({width:390,height:844}); await settle(mobilePage);
  await mobilePage.screenshot({path:path.join(output,'recovery-unavailable-mobile.png'),fullPage:true});
  await mobile.close();

  const noJs = await browser.newContext({viewport:{width:390,height:844},isMobile:true,javaScriptEnabled:false});
  const noJsPage = await noJs.newPage(); await noJsPage.goto(`${base}/login`); await settle(noJsPage);
  check('Server output: content visible without JavaScript',await noJsPage.getByRole('heading',{name:'Acesse o United Team',exact:true}).isVisible());
  check('Server output: password never in GET',await noJsPage.locator('form').getAttribute('method')==='post');
  await noJs.close();
  check('No browser exceptions',pageErrors.length===0,pageErrors);
  await fs.writeFile(path.join(output,'qa-results.json'),JSON.stringify({checks,layouts,pageErrors,total:checks.length,passed:checks.filter(c=>c.passed).length,failed:checks.filter(c=>!c.passed)},null,2));
  console.log(JSON.stringify({total:checks.length,passed:checks.filter(c=>c.passed).length,failed:checks.filter(c=>!c.passed)}));
  await browser.close();
}
run().catch(async error=>{await fs.writeFile(path.join(output,'qa-error.json'),JSON.stringify({message:error.message,checks,layouts,pageErrors},null,2));console.error(error);process.exit(1)});
