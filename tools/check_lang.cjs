// 检查网站的高棉文 / 英文切换：英文模式下还剩哪些高棉文没有翻译；两种语言里学生复制的 Prompt（data-copy）和 <pre> 必须一模一样；切回高棉文必须和原来完全相同。
// 用法：node tools/check_lang.cjs http://127.0.0.1:8080/learn/     （需要 playwright 和 Chrome，全部通过时最后一行是 failed 0）
// 新加的高棉文没有英文时会列出来：把「高棉文: 英文」加到 learn/lang-en.js（Token 页加到 learn/command-skill/token/lang-en.js）。
const {chromium}=require('playwright');const B=process.argv[2];
(async()=>{const b=await chromium.launch({channel:process.env.CHROME?undefined:'chrome',executablePath:process.env.CHROME});
let fail=0;const bad=(...a)=>{fail++;console.log('FAIL',...a)};
const p=await b.newPage();p.on('pageerror',e=>bad('js error',e.message));
const GIF=Buffer.from('R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==','base64');
await p.route(/\.(jpg|png|webp)(\?|$)/,r=>r.fulfill({contentType:'image/gif',body:GIF}));await p.route(/\.(mp4|mp3)(\?|$)|fonts\.g/,r=>r.abort());
await p.addInitScript(()=>{localStorage.setItem('cohub-track','content');
 window.__left=()=>{const K=/[\u1780-\u17ff]/,o=[],w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode())if(K.test(n.data)&&!n.parentElement.closest('script,style,pre,.srtani,[data-nolang]')&&LANG.en(n.data)===n.data)o.push(n.data.trim());
  document.querySelectorAll('[alt],[aria-label],[placeholder],[title]').forEach(e=>['alt','aria-label','placeholder','title'].forEach(a=>{const v=e.getAttribute(a);if(v&&K.test(v)&&!e.closest('[data-nolang]'))o.push('@'+a+' '+v)}));return o};
 window.__copy=()=>JSON.stringify([[...document.querySelectorAll('[data-copy]')].map(e=>e.dataset.copy),[...document.querySelectorAll('pre')].map(e=>e.textContent)]);
 window.__all=()=>{const o=[],w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode())if(!n.parentElement.closest('script,style'))o.push(n.data);document.querySelectorAll('[alt],[aria-label],[placeholder],[title]').forEach(e=>o.push(e.getAttribute('alt')+e.getAttribute('aria-label')+e.getAttribute('placeholder')+e.title));return JSON.stringify(o)}});
await p.goto(B+'?lang=km');
const R=await p.evaluate(()=>{const L=LEARN,t=L.tracks[0];return['home','start',...t.pages,...t.courses.flatMap(c=>L.courses.find(x=>x.id===c).lessons.map((_,i)=>`lesson/${c}/${i+1}`)),'tips/code','tips/content','tips/mix','tips/skills','search/skill','search/zzzz']});
await p.evaluate(()=>{location.hash='kb'});await p.waitForTimeout(150);R.push(...await p.$$eval('a.c[href^="#kb/"]',a=>a.map(x=>x.getAttribute('href').slice(1))));
const left=new Map(),keep=new Set(['ដប់ភាគរយ','ពីរដុល្លារកន្លះ','ប្រាំបួនលើដប់ប្រាំមួយ','អេ អាយ', /* examples of Khmer spelling for TTS */
 'Add ។ or , so the voice pauses','Change only [ប្រធានបទ] (the topic) · Copy a style Prompt from the "Template Video" page']); /* English sentences that quote Khmer */
const cmp=async(name)=>{await p.evaluate(()=>LANG.set('km'));const k=await p.evaluate(()=>[__copy(),__all()]);
 await p.evaluate(()=>LANG.set('en'));const e=await p.evaluate(()=>[__copy(),__left()]);
 await p.evaluate(()=>LANG.set('km'));const z=await p.evaluate(()=>__all());
 if(k[0]!==e[0])bad(name,'a Prompt changed with the language');if(z!==k[1])bad(name,'switching back does not restore the Khmer');
 e[1].filter(s=>!keep.has(s)).forEach(s=>left.set(s,name))};
for(const h of R){await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(60);await cmp(h)}
await p.evaluate(()=>{location.hash='edits'});await p.waitForTimeout(150);
for(const i of await p.$$eval('[data-vid]',a=>[...new Set(a.map(x=>x.dataset.vid))])){await p.evaluate(i=>document.querySelector(`#main [data-vid="${i}"]`).click(),i);await cmp('video '+i)}
await p.goto(B+'command-skill/token/?lang=km');await p.evaluate(()=>{document.getElementById('done').style.display='block'});await cmp('token page');
for(const m of await p.evaluate(()=>Object.values(ERR)))if(await p.evaluate(m=>LANG.en(m)===m,m))left.set(m,'token page');
left.forEach((n,s)=>bad(n,'no English for:',s));console.log('pages',R.length+1,'failed',fail);await b.close();process.exit(fail?1:0)})();
