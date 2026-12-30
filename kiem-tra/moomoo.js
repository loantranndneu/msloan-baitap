#!/usr/bin/env node
/* Kiểm tra trang Lộ Trình Cho Bé 5 Tuổi (moomoo/), lớp MooMoo Trâu Vàng.
   Chạy: node kiem-tra/moomoo.js   (khoảng 5 phút). Có LỖI thì không đẩy lên.
   Mỗi ngày của tuần 10 đến 23: mở được từ link của em, quiz làm được, nộp bài gửi đúng sự kiện 'submit', đủ điểm, đúng mã em.
   Thêm: bài làm dở gửi về, mở máy khác vẫn còn, nộp rồi thì ngừng gửi, hình khoá khi đang đọc, link xem thử của cô. */
const fs=require('fs'),path=require('path'),cp=require('child_process');let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require(cp.execSync('npm root -g').toString().trim()+'/playwright'))}
const ROOT=path.resolve(__dirname,'..'),SITE='https://loantranndneu.github.io/msloan-baitap/';let bad=0;const kq=(ok,t,g)=>{if(!ok)bad++;console.log((ok?'ĐẠT  ':'LỖI  ')+t+(g?' · '+g:''))};
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const T={'.js':'text/javascript','.html':'text/html; charset=utf-8','.json':'application/json','.jpg':'image/jpeg'};
const P=JSON.parse(fs.readFileSync(path.join(ROOT,'moomoo/plan.json'),'utf8'));
(async()=>{const br=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 async function mo(hash,tsv,ctx,hong){const c=await br.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Ho_Chi_Minh'}),rows=[],errs=[];await c.route('**/*',r=>{const u=r.request().url();
   if(/formResponse/.test(u)){if(hong)return r.abort();rows.push([...new URLSearchParams(r.request().postData()||'').values()]);return r.fulfill({status:200,body:'ok'})}
   if(/output=tsv/.test(u))return r.fulfill({status:200,body:tsv||'',headers:{'access-control-allow-origin':'*'}});
   if(u.startsWith(SITE)){let f=decodeURIComponent(u.slice(SITE.length).split(/[?#]/)[0]);if(f.endsWith('/')||!f)f+='index.html';f=path.join(ROOT,f);if(fs.existsSync(f))return r.fulfill({status:200,body:fs.readFileSync(f),contentType:T[path.extname(f)]||'application/octet-stream'})}
   return r.abort()});
  const pg=await c.newPage();pg.on('pageerror',e=>errs.push(e.message));
  await pg.addInitScript("const S=setTimeout;window.setTimeout=(f,ms,...a)=>S(f,ms>=700&&ms<2000?25:ms,...a)");
  await pg.goto(SITE+'moomoo/#'+hash+(ctx===0?'':'~X'+b64({s:'thu1',n:'Bé Thử',g:5,a:'A-'+hash,k:'c:BT1|'+hash,t:'Bài thử '+hash,b:'https://msloanphonics.pages.dev/',y:'Bài chung'})));await pg.waitForSelector('#u1 .viec');await pg.waitForTimeout(150);return{c,pg,rows,errs}}
 const lam=(pg,id,sai)=>pg.evaluate(async([id,sai])=>{const z=ms=>new Promise(r=>setTimeout(r,ms)),b=document.getElementById(id);for(let k=0;k<40;k++){const h=b.querySelector('h3')?.textContent||'';if(/^Con được/.test(h))return h;const t=b.innerHTML.slice(0,400);
   if(b.querySelector('.mt')){for(let i=0;i<3;i++){b.querySelector(`[data-l="${i}"]`).click();for(const x of b.querySelectorAll('[data-r]:not(:disabled)')){x.click();if(x.disabled)break}}}
   else{const O=[...b.querySelectorAll('[data-o]')];O[k%O.length].click();const n=b.querySelector('.nhac');if(n)n.click()}
   for(let i=0;i<80&&b.innerHTML.slice(0,400)===t;i++)await z(10)}return''},[id,sai]);
 let dat=0,tong=0;for(const w of P.W.filter(w=>!w.cu))for(let d=1;d<=7;d++){tong++;const D=w.days[d-1],h=`hw-lt-w${w.w}d${d}`,A=await mo(h),g=A.pg;const L=[];
  if(!(await g.innerText('#ti')).includes(D.t))L.push('sai bài');for(const i of D.v)await g.click(`#u1 .viec [data-go="${i}"]`);
  for(const id of D.v.includes(6)?['quiz']:['q2','q3'])if(!/^Con được/.test(await lam(g,id)))L.push('quiz '+id);
  await g.click('.muc [data-go="0"]');await g.click('#nop');if(await g.locator('#ndo').count())await g.click('#ndo');await g.waitForTimeout(80);
  const s=A.rows.filter(v=>v.includes('submit'));if(s.length!==1)L.push('nộp '+s.length);else{const j=JSON.parse(s[0].find(x=>/^\{/.test(x)));const wr=(j.x||[]);if(j.sid!=='thu1'||j.aid!=='A-'+h||j.k!=='c:BT1|'+h||j.n!==10||!(j.s>=0)||j.s+wr.length!==10||wr.some(x=>!x.q||!x.a||!x.c)||new Set(wr.map(x=>x.n)).size!==wr.length)L.push('dòng nộp sai '+JSON.stringify(j).slice(0,200))}
  if(!/Đã nộp cho cô/.test(await g.innerText('#snd')))L.push('không báo đã nộp');if(await g.evaluate(()=>document.documentElement.scrollWidth>390))L.push('tràn ngang');if(A.errs.length)L.push(A.errs[0]);if(L.length)kq(false,h,L.join('; '));else dat++;await A.c.close()}
 kq(dat===tong&&tong===98,`mở, làm, nộp: ${dat}/${tong} ngày`);
 {const A=await mo('hw-lt-w10d5');await lam(A.pg,'q2');await A.pg.evaluate(()=>__TDPUSH());await A.pg.waitForTimeout(150);const v=A.rows.filter(v=>v.includes('rq')).pop(),j=v&&JSON.parse(v.find(x=>/^\{/.test(x)));kq(!!j&&j.p.d===1&&j.p.dn===6&&j.g.q2,'gửi bài làm dở',j&&JSON.stringify(j.p));
  await A.pg.evaluate(()=>{location.hash='lo-trinh'});await A.pg.reload();await A.pg.waitForSelector('#u1 .viec');kq(/Bé Thử/.test(await A.pg.innerText('#who'))&&/hw-lt-w10d5/.test(await A.pg.evaluate(()=>location.hash)),'sang mục khác rồi tải lại vẫn đúng em, đúng bài');
  await A.pg.evaluate(()=>{location.hash='w3-1'});await A.pg.waitForTimeout(100);kq(!(await A.pg.locator('#nop').count()),'bài ôn thêm không có nút nộp');await A.c.close();
  const B=await mo('hw-lt-w10d5','a\tb\r\n'+['t','Bé Thử','5','x','rq','',JSON.stringify(j)].join('\t'));await B.pg.waitForTimeout(300);kq(/1\/6/.test(await B.pg.innerText('.tinh')),'mở máy khác vẫn còn bài dở');
  await B.pg.click('.muc [data-go="0"]');await B.pg.click('#nop');await B.pg.click('#ndo');await B.pg.waitForTimeout(100);const n=B.rows.length;await B.pg.evaluate(()=>{const r=document.querySelector('[data-t="1"]');r.click();__TDPUSH()});await B.pg.waitForTimeout(100);kq(B.rows.length===n,'nộp rồi thì ngừng gửi bài dở');kq((await B.pg.getAttribute('#lo','href'))==='https://msloanphonics.pages.dev/','nút Về trang của em');await B.c.close()}
 {const A=await mo('hw-lt-w10d5','',1,1);await A.pg.click('.muc [data-go="0"]');await A.pg.click('#nop');await A.pg.click('#ndo');await A.pg.waitForTimeout(150);kq(/Chưa gửi được/.test(await A.pg.innerText('#snd')),'mất mạng thì báo chưa gửi được');await A.c.close()}
 {const A=await mo('hw-lt-w11d3','',0);kq(/Tuần 11/.test(await A.pg.innerText('#kik'))&&/xem thử/.test(await A.pg.innerText('#who'))&&!(await A.pg.locator('#nop').count())&&await A.pg.isVisible('#pick'),'cô mở link xem trước');await A.c.close()}
 await br.close();console.log(bad?`\n${bad} LỖI: KHÔNG được đẩy lên.`:'\nTất cả đạt.');process.exit(bad?1:0)})();
