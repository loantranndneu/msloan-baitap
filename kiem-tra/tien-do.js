#!/usr/bin/env node
/* Kiểm tra: mọi trang bài đều gửi tiến độ làm dở về Sổ tay, và mở bằng máy khác thì bài làm dở vẫn còn.
   Chạy: node kiem-tra/tien-do.js   (khoảng 2 phút). Có LỖI thì không đẩy lên. */
const fs=require('fs'),path=require('path'),cp=require('child_process');let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require(cp.execSync('npm root -g').toString().trim()+'/playwright'))}
const ROOT=path.resolve(__dirname,'..'),SITE='https://loantranndneu.github.io/msloan-baitap/';
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const T={'.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};let bad=0;
const kq=(ok,t,g)=>{if(!ok)bad++;console.log((ok?'ĐẠT  ':'LỖI  ')+t+(g?' · '+g:''))};
const BAI=[['starters/clothes/','hw-cl-w1d1'],['starters/newyear/','hw-ny-w1d1'],['starters/xmas/','hw-xmas-w1d1'],['starters/unit4/','hw-u4-w1d1'],['starters/ioe/','hw-ioe-w3d1'],['starters/cuoiky/','hw-ck-w1d1']];
const PHO=fs.readdirSync(path.join(ROOT,'phonics')).filter(d=>fs.existsSync(path.join(ROOT,'phonics',d,'index.html')));
(async()=>{const br=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
 async function mo(p,hash,tsv,g){const c=await br.newContext(),rows=[],errs=[];await c.route('**/*',r=>{const u=r.request().url();
   if(/formResponse/.test(u)){const q=new URLSearchParams(r.request().postData()||'');const v=[...q.values()];rows.push(v);return r.fulfill({status:200,body:'ok'})}
   if(/output=tsv/.test(u))return r.fulfill({status:200,body:tsv||'',headers:{'access-control-allow-origin':'*'}});
   if(u.startsWith(SITE)){let f=decodeURIComponent(u.slice(SITE.length).split(/[?#]/)[0]);if(f.endsWith('/')||!f)f+='index.html';f=path.join(ROOT,f);if(fs.existsSync(f))return r.fulfill({status:200,body:fs.readFileSync(f),contentType:T[path.extname(f)]||'application/octet-stream'});return r.fulfill({status:404,body:''})}
   return r.fulfill({status:200,body:'',headers:{'access-control-allow-origin':'*'}})});
  const pg=await c.newPage();pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());
  await pg.goto(SITE+p+'#'+hash+'~X'+b64({s:'thu1',n:'Test Em',g:g||6,a:'W08-MON-TEST-01',k:'c:1|Test@8#0',t:'Bai thu',up:1,b:SITE,z:''}));await pg.waitForTimeout(1800);return {c,pg,rows,errs}}
 const rq=rows=>rows.map(v=>v.includes('rq')?JSON.parse(v.find(x=>/^\{/.test(x))):null).filter(j=>j&&j.p).pop();
 for(const [p,h] of BAI){const A=await mo(p,h);const kind=await A.pg.evaluate(()=>typeof STATE!=='undefined'?'st':'ans');
  const LSK=()=>JSON.stringify(Object.keys(localStorage).filter(k=>/^(ioe|ck):/.test(k)).map(k=>JSON.parse(localStorage.getItem(k)).ans||{}));
  if(kind=='st')await A.pg.evaluate(()=>{STATE.yhw=true;STATE.vo=true;STATE.rec_speak=true;STATE.sent_speak=true;saveState()});
  else await A.pg.evaluate(()=>{const b=[...document.querySelectorAll('#main button')].find(b=>Object.keys(b.dataset).length&&!b.dataset.tab&&!b.dataset.day&&!b.id&&!/🔊|Nghe/.test(b.textContent));if(b)b.click();const i=document.querySelector('#main input[data-k]');if(i){i.value='abc';i.dispatchEvent(new Event('input',{bubbles:true}))}});
  await A.pg.evaluate(()=>__TDPUSH());await A.pg.waitForTimeout(300);const j=rq(A.rows);
  kq(!!j&&j.p.dn>0&&j.p.d>0&&!!j.k&&!A.errs.length,p+' gửi tiến độ',j?JSON.stringify(j.p):A.errs[0]||'không có dòng tiến độ');if(!j){await A.c.close();continue}
  const tsv=['ts','Test Em','6','Bai thu','rq','',JSON.stringify(j)].join('\t');await A.c.close();
  const B=await mo(p,h,'a\tb\r\n'+tsv);const ok=kind=='st'?await B.pg.evaluate(()=>!!(STATE.vo&&STATE.sent_speak)):Object.keys(j.g.ans).every((x,_,q)=>true)&&(await B.pg.evaluate(LSK)).includes(JSON.stringify(j.g.ans).slice(1,-1));
  kq(ok&&!B.errs.length,p+' mở máy khác vẫn còn bài dở',B.errs[0]);
  if(kind=='st')await B.pg.evaluate(()=>{STATE.submitted=1});else{const s=B.pg;await s.evaluate(()=>{const t=[...document.querySelectorAll('[data-tab="sub"]')][0];t&&t.click()});for(let i=0;i<2;i++){await s.evaluate(()=>{const b=document.getElementById('sub');b&&b.click()});await s.waitForTimeout(200)}kq(B.rows.some(v=>v.includes('submit')),p+' nộp được bài')}
  const n=B.rows.length;await B.pg.evaluate(()=>__TDPUSH());await B.pg.waitForTimeout(200);kq(B.rows.length===n,p+' nộp rồi thì không gửi tiến độ nữa');await B.c.close()}
 for(const d of PHO){const s=fs.readFileSync(path.join(ROOT,'phonics',d,'index.html'),'utf8'),m=s.match(/\^#(hw-[a-z0-9-]+)-w/);
  for(const [g,lv] of [[3,2],[1,1],[101,1],[102,1]]){const A=await mo('phonics/'+d+'/',m[1]+'-w1d1','',g);const r=await A.pg.evaluate(()=>({lv:/Mức 1 · Lớp/.test(document.body.innerText)?1:2,p:window.__recStat?window.__recStat():null}));kq(r.lv===lv&&!!r.p&&r.p.dn>0&&!A.errs.length,`phonics/${d} lớp ${g===101?'Pre-K':g===102?'K':g} → Mức ${r.lv}`,r.p?JSON.stringify(r.p):'chưa có số liệu tiến độ '+(A.errs[0]||''));await A.c.close()}}
 await br.close();console.log(bad?`\n${bad} LỖI: KHÔNG được đẩy lên.`:'\nTất cả đạt.');process.exit(bad?1:0)})();
