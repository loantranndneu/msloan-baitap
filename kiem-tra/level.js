#!/usr/bin/env node
/* Kiểm tra trang có 2 mức: em có level trong Google Sheet chỉ thấy bài của mình.   node kiem-tra/level.js */
const fs=require('fs'),path=require('path'),cp=require('child_process');let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require(cp.execSync('npm root -g').toString().trim()+'/playwright'))}
const ROOT=path.resolve(__dirname,'..'),SITE='https://loantranndneu.github.io/msloan-baitap/';let bad=0;const kq=(o,t,g)=>{if(!o)bad++;console.log(o?'ĐẠT ':'LỖI ',t,g||'')};
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const T={'.js':'text/javascript','.html':'text/html; charset=utf-8','.webp':'image/webp','.css':'text/css'};
const HS='Mã em\tTên\tLớp\tLevel\r\ne1\tA\tS\t1\r\ne2\tB\tS\t2\r\ne3\tC\tS\t';
const TRANG=[['starters/clothes/',['hw-cl-w1d1','hw-cl-w1d2','hw-cl-w1d3','hw-cl-w1d4','hw-cl-w1d5','hw-cl-w1d6','hw-cl-w1d7']]];
(async()=>{const br=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
 async function mo(p,h,s,o={}){const c=await br.newContext({viewport:{width:430,height:932}}),R={c,errs:[],rows:[]};await c.route('**/*',async r=>{const u=r.request().url(),H={'access-control-allow-origin':'*'};
   if(/formResponse/.test(u)){R.rows.push([...new URLSearchParams(r.request().postData()||'').values()]);return r.fulfill({status:200,body:'ok'})}
   if(/gid=1320085800/.test(u)){if(o.cham)await new Promise(z=>setTimeout(z,o.cham));return o.hong&&o.hong-->0?r.abort():r.fulfill({status:200,body:HS,headers:H})}
   if(u.startsWith(SITE)){let f=decodeURIComponent(u.slice(SITE.length).split(/[?#]/)[0]);if(f.endsWith('/'))f+='index.html';f=path.join(ROOT,f);return fs.existsSync(f)?r.fulfill({status:200,body:fs.readFileSync(f),contentType:T[path.extname(f)]||'application/octet-stream'}):r.fulfill({status:404,body:''})}
   return r.fulfill({status:200,body:'',headers:H})});
  const g=R.pg=await c.newPage();g.on('pageerror',e=>R.errs.push(e.message));g.on('dialog',d=>d.dismiss());if(o.cu)await g.addInitScript(()=>localStorage.setItem('ny_lv_Test Em','2'));
  await g.goto(SITE+p+'#'+h+(s?'~X'+b64({s,n:'Test Em',g:6,a:'A1',k:'c:1',t:'Bai thu',up:1,b:SITE,z:''}):''));await g.waitForTimeout(o.cham?200:700);await g.evaluate(()=>{showTab('speak');__goSpk('proj')});await g.waitForTimeout(300);R.xem=()=>g.evaluate(()=>({t:document.querySelector('#spkBody').innerText,all:document.querySelector('#app').textContent,nut:document.querySelectorAll('[data-lv]').length,l1:document.querySelectorAll('.l1grid').length,l2:document.querySelectorAll('.c2').length,thu:!!document.querySelector('#spkBody [data-r],#spkBody .recb,#spkBody audio')}));return R}
 /* trang Starters nào có 2 mức cũng phải tự nhận level và có trong danh sách TRANG */
 for(const d of fs.readdirSync(path.join(ROOT,'starters'))){const j=path.join(ROOT,'starters',d,'app.js');if(d=='mau'||!fs.existsSync(j))continue;const a=fs.readFileSync(j,'utf8'),h=fs.readFileSync(path.join(ROOT,'starters',d,'index.html'),'utf8');if(!/M[uứ]c [12]|Level [12]|LEVEL\./.test(a))continue;kq(/level\.js/.test(h)&&/LEVEL\.(theo|get)/.test(a)&&TRANG.some(t=>t[0]=='starters/'+d+'/'),'trang starters/'+d+' tự nhận level')}
 for(const [p,D] of TRANG){
  for(const h of D)for(const [s,w] of [['e1',1],['e2',2],['e3',2]]){const R=await mo(p,h,s),x=await R.xem();kq(!x.nut&&x.l1===(w==1?1:0)&&x.l2===(w==2?1:0)&&!/Mức [12]/.test(x.all)&&!R.errs.length,h+' em '+s+' chỉ thấy bài level '+w,R.errs.join()+(x.all.match(/.{20}Mức [12].{20}/)||''));await R.pg.evaluate(()=>__goSpk('shadow'));await R.pg.waitForTimeout(200);const y=await R.xem(),V=await R.pg.evaluate(()=>{const k=DAY.cam.proj;return [1,2].map(l=>SHV[SHPLAN[l][k][0]].name)});kq(y.t.includes(V[w-1])&&!y.t.includes(V[2-w])&&!y.nut&&!/Mức [12]/.test(y.all),h+' em '+s+' shadowing đúng video');if(h==D[0]&&s!='e3')await R.pg.screenshot({path:'/tmp/lv_'+s+'.png'});await R.c.close()}
  {const R=await mo(p,D[0],'e1',{cu:1}),x=await R.xem();kq(x.l1===1&&!x.nut,'em lỡ bấm mức khác từ trước vẫn về đúng level');
   await R.pg.evaluate(()=>{STATE.rec_proj=true;STATE.rec_shadow=true;STATE.shadow=true;saveState();showTab('submit');document.querySelector('#sub').click();document.querySelector('#sub').click()});await R.pg.waitForTimeout(400);kq(R.rows.some(v=>v.includes('submit')),'nộp bài gửi về cô');await R.c.close()}
  {const R=await mo(p,D[0],'e1',{cham:11000});let x=await R.xem();const cho=/Đang mở bài/.test(x.t)&&!x.nut;await R.pg.waitForTimeout(12000);x=await R.xem();kq(cho&&x.l1===1&&!x.nut,'Google trả lời chậm 11 giây: chờ rồi hiện đúng bài');await R.c.close()}
  {const R=await mo(p,D[0],'e1',{hong:2});await R.pg.waitForTimeout(4500);const x=await R.xem();kq(x.l1===1&&!x.nut,'đọc Sheet hỏng lần đầu: tự thử lại');await R.c.close()}
  {const O={hong:0},R=await mo(p,D[0],'e2',O);O.hong=99;await R.pg.reload();await R.pg.waitForTimeout(500);await R.pg.evaluate(()=>{showTab('speak');__goSpk('proj')});const x=await R.xem();kq(x.l2===1&&!x.nut,'lần sau mất mạng tới Sheet: máy nhớ level, hiện ngay');await R.c.close()}
  {const R=await mo(p,D[0],'e1',{hong:99});await R.pg.waitForTimeout(15500);const x=await R.xem();kq(x.nut===2,'không đọc được Sheet lần nào: vẫn làm được bài bằng nút chọn');await R.c.close()}
  {const R=await mo(p,D[0],''),x=await R.xem();kq(x.nut===2&&!R.errs.length,'cô mở xem: có 2 nút xem thử',R.errs.join());await R.c.close()}
 }
 await br.close();console.log(bad?bad+' LỖI':'Tất cả đạt');process.exit(bad?1:0)})();
