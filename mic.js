/* mic.js – lớp bảo vệ thu âm dùng chung (Ms. Loan)
   - Nhắc bấm "Cho phép" micro, hướng dẫn mở khoá khi bị chặn
   - Thanh đo tiếng khi đang thu: thấy ngay máy có nghe tiếng em không
   - Im lặng lâu -> nhắc nói to / đổi micro; chọn micro (máy tính có nhiều mic)
   - Thu xong mà không có tiếng -> báo thu lại
   - Chuyển tab / rời trang khi đang thu -> tự dừng và giữ bản thu
   - Nút "Gửi cô" nhấp nháy; rời trang khi còn bản thu chưa gửi -> hỏi lại */
(function(){
if(window.__MICJS)return;window.__MICJS=1;
const MD=navigator.mediaDevices;if(!MD||!MD.getUserMedia||!window.MediaRecorder)return;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const css=`#mj-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;background:#fff;color:#222;border:3px solid #e53935;border-radius:18px;box-shadow:0 6px 24px #0004;padding:10px 14px;font:600 16px/1.35 system-ui,sans-serif;width:min(560px,94vw);display:none}
#mj-bar.on{display:block}#mj-bar .r{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
#mj-bar .dot{width:14px;height:14px;border-radius:50%;background:#e53935;animation:mjb 1s infinite}
#mj-bar .lv{flex:1;min-width:120px;height:16px;border-radius:9px;background:#eee;overflow:hidden}#mj-bar .lv i{display:block;height:100%;width:0;background:linear-gradient(90deg,#43a047,#fdd835,#e53935);transition:width .08s}
#mj-bar .w{margin-top:6px;color:#c62828;display:none}#mj-bar .w.on{display:block}
#mj-bar select{font:inherit;font-size:14px;max-width:100%;padding:3px;border-radius:8px}
#mj-bar .ok{color:#2e7d32}
.mj-m{position:fixed;inset:0;z-index:2147483001;background:#0007;display:flex;align-items:center;justify-content:center;padding:14px}
.mj-m>div{background:#fff;color:#222;border-radius:18px;max-width:520px;width:100%;padding:18px 20px;font:16px/1.5 system-ui,sans-serif;box-shadow:0 10px 40px #0006}
.mj-m h3{margin:0 0 8px;font-size:20px}.mj-m ol{margin:6px 0 10px;padding-left:22px}.mj-m .b{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:10px}
.mj-m button{font:600 16px system-ui,sans-serif;border:0;border-radius:12px;padding:9px 16px;cursor:pointer;background:#eee}.mj-m button.p{background:#e53935;color:#fff}
#mj-ask{position:fixed;top:10px;left:10px;z-index:2147483002;background:#fff8e1;color:#5d4037;border:3px solid #ffb300;border-radius:16px;padding:12px 16px;font:700 17px/1.4 system-ui,sans-serif;max-width:min(420px,92vw);box-shadow:0 6px 24px #0004}
#mj-ask .ar{font-size:30px;display:block;animation:mju 1s infinite}
.mj-hide{display:none!important}.mj-pend:not([disabled]){animation:mjp 1.2s infinite}
@keyframes mjb{50%{opacity:.25}}@keyframes mju{50%{transform:translateY(-6px)}}@keyframes mjp{0%,100%{box-shadow:0 0 0 0 #e5393599}60%{box-shadow:0 0 0 10px #e5393500}}`;
const addCss=()=>{if(document.getElementById('mj-css'))return;const s=document.createElement('style');s.id='mj-css';s.textContent=css;(document.head||document.documentElement).appendChild(s)};
const el=(h)=>{addCss();const d=document.createElement('div');d.innerHTML=h;const n=d.firstElementChild;document.body.appendChild(n);return n};
function modal(title,body,btns){document.querySelectorAll('.mj-m').forEach(x=>x.remove());const m=el(`<div class="mj-m"><div><h3>${title}</h3>${body}<div class="b"></div></div></div>`);const b=m.querySelector('.b');
  (btns||[['Em hiểu rồi',null,1]]).forEach(([t,f,p])=>{const x=document.createElement('button');x.textContent=t;if(p)x.className='p';x.onclick=()=>{m.remove();f&&f()};b.appendChild(x)});return m}
const UA=navigator.userAgent||'',IOS=/iP(hone|ad|od)/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),WK=IOS||(/AppleWebKit/.test(UA)&&!/Chrome|Chromium|Edg|OPR|Firefox/.test(UA));
const isMac=/Mac/.test(navigator.platform||''),isEdge=/Edg\//.test(navigator.userAgent),isSafari=/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent),isZalo=/Zalo/i.test(navigator.userAgent);
function blockedHelp(){const st=isSafari?`<ol><li>Trên thanh menu bấm <b>Safari → Cài đặt cho trang web này</b> (Settings for this website).</li><li>Ở dòng <b>Micrô</b> chọn <b>Cho phép</b>.</li><li>Bấm <b>Tải lại trang</b> ở dưới.</li></ol>`
 :`<ol><li>Bấm vào biểu tượng <b>🔒 (ổ khoá)</b> hoặc <b>⚙</b> ở bên trái ô địa chỉ trang web (trên cùng màn hình).</li><li>Tìm dòng <b>Micrô / Microphone</b> → bật <b>Cho phép / Allow</b>.</li><li>Bấm <b>Tải lại trang</b> ở dưới rồi bấm 🎤 lại.</li></ol>`;
 modal('🎤 Máy đang <u>chặn</u> micro của trang này',`<p>Vì vậy máy <b>không thu được</b> tiếng em đọc. Cách mở:</p>${st}<p style="font-size:14px;color:#666">Nếu vẫn không được: kiểm tra trong cài đặt máy tính (${isMac?'System Settings → Privacy & Security → Microphone → bật cho trình duyệt':'Settings → Privacy → Microphone → bật "Let apps/desktop apps access your microphone"'}).</p>`,[['Để sau',null],['🔄 Tải lại trang',()=>location.reload(),1]])}
function errHelp(e){const n=e&&e.name;if(n==='NotAllowedError'||n==='SecurityError'||n==='PermissionDeniedError')return blockedHelp();
 if(n==='NotFoundError'||n==='DevicesNotFoundError'||n==='OverconstrainedError'){LS.set('mj-mic','');return modal('🎤 Máy chưa tìm thấy micro','<ol><li>Nếu máy tính bàn: em cắm <b>tai nghe có micro</b> hoặc micro rời.</li><li>Cắm xong, bấm <b>Tải lại trang</b> rồi bấm 🎤 lại.</li></ol>',[['Để sau',null],['🔄 Tải lại trang',()=>location.reload(),1]])}
 if(n==='NotReadableError'||n==='TrackStartError'||n==='AbortError')return modal('🎤 Micro đang bận','<p>Micro đang bị ứng dụng khác dùng (Zoom, Google Meet, Zalo gọi video…).</p><ol><li>Em tắt cuộc gọi / ứng dụng đó.</li><li>Bấm <b>Tải lại trang</b> rồi bấm 🎤 lại.</li></ol>',[['Để sau',null],['🔄 Tải lại trang',()=>location.reload(),1]]);
 modal('🎤 Chưa mở được micro','<p>Em thử bấm <b>Tải lại trang</b>. Nếu vẫn lỗi, em mở bài bằng <b>Google Chrome</b>.</p>',[['Để sau',null],['🔄 Tải lại trang',()=>location.reload(),1]])}
async function permState(){try{return (await navigator.permissions.query({name:'microphone'})).state}catch(e){return ''}}
/* ---- bọc getUserMedia ---- */
const MIC=new WeakSet(),orig=MD.getUserMedia.bind(MD);
MD.getUserMedia=async function(c){const wantA=c&&c.audio,wantV=c&&c.video;if(!wantA||wantV)return orig(c);
  if(isZalo)modal('🎤 Em đang mở bài trong Zalo','<p>Zalo hay không cho thu âm. Em bấm <b>⋯</b> (góc trên) → <b>Mở bằng trình duyệt</b> rồi làm tiếp nhé.</p>');
  if(WK){let ask=null;const tm=setTimeout(()=>{ask=el(`<div id="mj-ask"><span class="ar">⬆️</span>Nếu máy hỏi quyền dùng micro, em bấm <u>Cho phép</u> nhé.</div>`)},900);try{return await orig(c)}catch(e){errHelp(e);throw e}finally{clearTimeout(tm);ask&&ask.remove()}}
  const id=LS.get('mj-mic'),ac=Object.assign({echoCancellation:true,noiseSuppression:true,autoGainControl:true},typeof wantA==='object'?wantA:{},id?{deviceId:{ideal:id}}:{});
  let ask=null;const ps=await permState();
    const tm=setTimeout(()=>{ask=el(`<div id="mj-ask"><span class="ar">⬆️</span>Máy đang hỏi quyền dùng micro.<br>Em bấm <u>Cho phép</u> / <u>Allow</u> ở ô hiện ra phía trên màn hình nhé.<br><span style="font-weight:500;font-size:14px">Chưa bấm Cho phép thì máy chưa thu âm.</span></div>`)},ps==='prompt'?0:700);
  try{const s=await orig({audio:ac});MIC.add(s);return s}
  catch(e){if(id&&(e.name==='OverconstrainedError'||e.name==='NotFoundError')){LS.set('mj-mic','');try{const s=await orig({audio:true});MIC.add(s);return s}catch(e2){errHelp(e2);throw e2}}errHelp(e);throw e}
  finally{clearTimeout(tm);ask&&ask.remove()}};
/* ---- thanh đo tiếng ---- */
let bar=null,cur=null,UNSENT=false;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-send]');if(b){UNSENT=false;document.querySelectorAll('.mj-pend').forEach(x=>x.classList.remove('mj-pend'))}},true);
function getBar(){if(bar)return bar;bar=el(`<div id="mj-bar"><div class="r"><span class="dot"></span><b>Đang thu <span class="t">0:00</span></b><span class="lv"><i></i></span><button type="button" class="stp" style="font:700 15px system-ui;border:0;border-radius:10px;background:#e53935;color:#fff;padding:6px 12px;cursor:pointer">⏹ Dừng</button></div><div class="w"></div><div class="r" style="margin-top:6px"><span style="font-size:14px;font-weight:500">Micro:</span><select></select></div></div>`);
  bar.querySelector('.stp').onclick=()=>{cur&&cur.state==='recording'&&cur.stop()};
  bar.querySelector('select').onchange=e=>{LS.set('mj-mic',e.target.value);const w=bar.querySelector('.w');w.innerHTML='Đã đổi micro. Em bấm <b>⏹ Dừng</b> rồi bấm 🎤 <b>thu lại</b> nhé.';w.className='w on'};return bar}
async function fillMics(stream){const sel=getBar().querySelector('select');try{const L=(await MD.enumerateDevices()).filter(d=>d.kind==='audioinput');const tr=stream.getAudioTracks()[0],now=tr&&tr.getSettings?tr.getSettings().deviceId:'';
  sel.innerHTML=L.map((d,i)=>`<option value="${d.deviceId}" ${d.deviceId===now?'selected':''}>${(d.label||('Micro '+(i+1))).replace(/</g,'&lt;')}</option>`).join('');sel.parentNode.style.display=L.length>1?'flex':'none'}catch(e){sel.parentNode.style.display='none'}}
function meter(stream){let ctx,an,buf,raf,peak=0,loud=0,last=Date.now(),t0=Date.now();try{const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();ctx.resume&&ctx.resume();an=ctx.createAnalyser();an.fftSize=1024;ctx.createMediaStreamSource(stream).connect(an);buf=new Float32Array(an.fftSize)}catch(e){}
  const b=getBar(),lv=b.querySelector('.lv i'),tt=b.querySelector('.t'),w=b.querySelector('.w');w.className='w';b.classList.add('on');fillMics(stream);
  const tick=()=>{const s=Math.round((Date.now()-t0)/1000);tt.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    if(an){an.getFloatTimeDomainData(buf);let m=0;for(let i=0;i<buf.length;i++){const v=Math.abs(buf[i]);if(v>m)m=v}peak=Math.max(peak,m);lv.style.width=Math.min(100,m*260)+'%';
      if(m>0.04){loud++;last=Date.now();if(w.dataset.k==='q'){w.className='w on ok';w.innerHTML='✅ Máy đã nghe thấy tiếng em. Em đọc tiếp nhé!';w.dataset.k='ok'}}
      else if(Date.now()-last>4000&&w.dataset.k!=='q'){w.dataset.k='q';w.className='w on';w.innerHTML='⚠️ Máy <b>chưa nghe thấy tiếng</b> em. Em đọc <b>to</b> hơn, ngồi gần máy hơn'+(b.querySelector('select').options.length>1?', hoặc <b>chọn micro khác</b> ở dưới rồi thu lại.':'. Nếu thanh màu vẫn không nhảy, em cắm tai nghe có micro.')}}
    raf=requestAnimationFrame(tick)};tick();
  return {stop(){cancelAnimationFrame(raf);const run=!!(ctx&&ctx.state==='running');try{ctx&&ctx.close()}catch(e){}b.classList.remove('on');delete w.dataset.k;return {peak,loud,dur:Date.now()-t0,ok:!an||!run||loud>=3}}}}
/* ---- bọc MediaRecorder ---- */
const OMR=window.MediaRecorder;
class MR extends OMR{constructor(s,o){super(s,o);this.__mic=MIC.has(s);this.__s=s;
  if(this.__mic){this.addEventListener('stop',()=>{const r=this.__m?this.__m.stop():null;this.__m=null;cur=null;
    if(r&&!r.ok)setTimeout(()=>{[...document.querySelectorAll('[data-send]')].filter(x=>!x.hidden&&x.offsetParent).forEach(x=>x.classList.add('mj-hide'))},150),setTimeout(()=>modal('🔇 Bản thu chưa có tiếng','<p>Máy <b>không nghe thấy</b> tiếng em trong bản vừa thu, nên cô sẽ không nghe được.</p><ol><li>Em ngồi gần máy, đọc <b>to và rõ</b>.</li><li>Khi thu, nhìn <b>thanh màu</b> ở dưới màn hình phải <b>nhảy lên</b> theo tiếng em.</li><li>Nếu thanh không nhảy: chọn <b>micro khác</b> ở thanh dưới, hoặc cắm tai nghe có micro.</li></ol><p>Em bấm <b>🎤 Thu lại</b> nhé.</p>'),50);
    else if(r)setTimeout(()=>{const L=[...document.querySelectorAll('[data-send]')].filter(x=>!x.hidden&&!x.disabled&&x.offsetParent);L.forEach(x=>x.classList.add('mj-pend'));if(L.length){UNSENT=true;L[0].scrollIntoView({block:'center',behavior:'smooth'})}},150)})}}
  start(ts){if(this.__mic){cur=this;document.querySelectorAll('.mj-hide,.mj-pend').forEach(x=>x.classList.remove('mj-hide','mj-pend'));this.__m=meter(this.__s);return ts===undefined?super.start():super.start(ts)}return ts===undefined?super.start():super.start(ts)}}
try{Object.defineProperty(MR,'name',{value:'MediaRecorder'})}catch(e){}
if(!WK)window.MediaRecorder=MR;
/* ---- chuyển tab / rời trang ---- */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cur&&cur.state==='recording'){cur.stop();setTimeout(()=>modal('⏹ Máy đã tự dừng thu','<p>Em vừa chuyển sang trang khác nên máy dừng thu và <b>giữ lại</b> phần đã thu. Em nghe lại, thiếu thì bấm <b>🎤 Thu lại</b>, đủ rồi thì bấm <b>📤 Gửi cô</b>.</p>'),300)}});
window.addEventListener('beforeunload',e=>{const rec=cur&&cur.state==='recording',uns=UNSENT&&[...document.querySelectorAll('.mj-pend')].some(x=>x.offsetParent);if(rec||uns){e.preventDefault();e.returnValue='Em còn bản thu chưa gửi cô. Em có chắc muốn rời trang không?';return e.returnValue}});
})();
