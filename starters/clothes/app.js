/* ===== Engine bài về nhà Starters (bản Unit 5 · 30/12–5/1, chép từ newyear: chỉ thay data.js + tên Emma/Alex lấy từ data) ===== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuffle=(a,seed)=>{a=a.slice();let x=seed||Date.now();const r=()=>(x=(x*9301+49297)%233280)/233280;for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%100003;return h};

/* ---- giọng đọc ---- */
let VOICE=null;function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/en-GB/i.test(x.lang)&&/female|Libby|Sonia|Serena|Kate|Google UK English Female/i.test(x.name))||v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/en-US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
let AU=null;const audKey=t=>String(t).replace(/[’]/g,"'").split(/\s+/).join(" ").trim();
/* chữ chạy karaoke: KT[câu]={t:[[bắt đầu,kết thúc] mỗi từ], g:"mf…" (m = giọng nam chữ xanh, f = giọng nữ chữ hồng)} */
function karHTML(t){const k=audKey(t),K=typeof KT!="undefined"&&KT[k],ws=String(t).split(/\s+/).filter(Boolean);
 return `<span class="kar" data-kar="${esc(k)}">${ws.map((w,i)=>`<span class="w w${K&&K.g?K.g[i]||"f":"f"}">${esc(w)}</span>`).join(" ")}</span>`}
let KRAF=0;
function karRun(k){cancelAnimationFrame(KRAF);document.querySelectorAll(".kar .w.now,.kar .w.done").forEach(e=>e.classList.remove("now","done"));const K=typeof KT!="undefined"&&KT[k];if(!K)return;
 const els=[...document.querySelectorAll(".kar")].filter(e=>e.dataset.kar===k);if(!els.length)return;const au=AU;
 const step=()=>{if(au!==AU)return;const t=au.currentTime;els.forEach(el=>el.querySelectorAll(".w").forEach((w,i)=>{const r=K.t[i];if(!r)return;w.classList.toggle("now",t>=r[0]&&t<r[1]+0.05);w.classList.toggle("done",t>=r[1]+0.05)}));
  if(!au.paused&&!au.ended)KRAF=requestAnimationFrame(step);else if(au.ended)setTimeout(()=>els.forEach(el=>el.querySelectorAll(".w").forEach(w=>w.classList.remove("now","done"))),600)};KRAF=requestAnimationFrame(step)}
function playAud(t,onend){const k=audKey(t),f=typeof AUD!="undefined"&&AUD[k];if(!f)return false;try{speechSynthesis.cancel()}catch(e){}if(AU)AU.pause();AU=new Audio(f);if(onend)AU.onended=onend;AU.onplaying=()=>karRun(k);AU.play().catch(()=>{});return true}
function stopAud(){if(AU)AU.pause();try{speechSynthesis.cancel()}catch(e){}}
function say(t,rate){if(playAud(t))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t));u.lang=(VOICE&&VOICE.lang)||"en-GB";if(VOICE)u.voice=VOICE;u.rate=rate||.85;speechSynthesis.speak(u)}catch(e){}}
function sayList(arr,gap){let i=0;const nx=()=>{if(i>=arr.length)return;const u=new SpeechSynthesisUtterance(arr[i++]);u.lang=(VOICE&&VOICE.lang)||"en-GB";if(VOICE)u.voice=VOICE;u.rate=.85;u.onend=()=>setTimeout(nx,gap||900);speechSynthesis.speak(u)};try{speechSynthesis.cancel();nx()}catch(e){}}

/* ---- chấm đáp án ---- */
const norm=s=>String(s??"").toLowerCase().replace(/[’`´]/g,"'").replace(/[–—-]/g," ").replace(/[.,!?;:"]/g," ")
  .replace(/\bit's\b/g,"it is").replace(/\bthey're\b/g,"they are").replace(/\bi'm\b/g,"i am").replace(/\bi've\b/g,"i have").replace(/\bhasn't\b/g,"has not")
  .replace(/\bhaven't\b/g,"have not").replace(/\bdoesn't\b/g,"does not").replace(/\bdon't\b/g,"do not").replace(/\bisn't\b/g,"is not").replace(/\bwhat's\b/g,"what is")
  .replace(/\b(he|she|mum|dad|grandpa|grandma|lucy|tom|sam) ?'s got\b/g,"$1 has got").replace(/\s+/g," ").trim();
const ok=(ans,given)=>String(ans).split("|").some(a=>String(given).split("|").some(g=>norm(a)===norm(g)));
const first=a=>String(a).split("|")[0];

/* ---- trạng thái ---- */
const HID=(location.hash.slice(1).split("~")[0]||"").split(".")[0];
const CT=(window.__STCTX)||null;
const ME=(CT&&CT.name)||LS.get("u4name","");
let SLV=(CT&&CT.sid&&window.LEVEL)?-1:0;   // level của em: -1 đang đọc Sheet, 0 chưa biết hoặc cô xem, 1/2 theo tab Học sinh
let DAY=null,STATE={};      // STATE[key]={v,ok}
const SKEY=()=>"u4_"+(DAY&&DAY.id)+"_"+(CT&&CT.sid||ME||"x");
function saveState(){LS.set(SKEY(),STATE)}

/* ================= giao diện ================= */
function home(){
  document.title="Bài về nhà Starters · Unit 5";
  $("#app").innerHTML=`<div class="card"><h1>👕 Starters · Unit 5 I like clothes</h1><p class="muted">Bài về nhà 30/12/2026 – 5/1/2027: ôn Buổi 1 và Buổi 2 Unit 5. Các em mở bài từ <b>Sổ tay</b> của lớp để điểm được gửi cho cô.</p>${/\/hw\//.test(location.pathname)?`<a class="btn ghost sm" href="../index.html#homework">📋 Về giáo án</a>`:""}
  ${[1].map(w=>`<h2>30/12 – 5/1</h2><div class="dlist">${BTD.filter(d=>d.wk==w).map(d=>`<a class="dayrow" href="#${d.id}"><span class="dd">${d.day} ${fmtD(d.date)}</span><span>${esc(d.title)}</span><span class="pill ${d.skill}">${SKN[d.skill]}</span><span class="muted">${tot(d)}′</span></a>`).join("")}</div>`).join("")}</div>`}
const SKN={listen:"🎧 Nghe",read:"📖 Đọc",speak:"🗣 Nói",write:"✍️ Viết",light:"🎮 Ôn nhẹ"};
const fmtD=s=>{const [y,m,d]=s.split("-");return d+"/"+m};
const tot=d=>Object.values(d.mins||{}).reduce((a,b)=>a+b,0);

function run(d){
  DAY=d;STATE=LS.get(SKEY(),{});document.title=d.day+" · "+d.title;
  const tabs=[];
  const hasV=!!(d.vocab||(d.pre&&d.pre.length));if(hasV)tabs.push(["vocab","📚 Từ vựng"]);tabs.push(["ex","✏️ Bài tập"]);
  if(d.listen)tabs.push(["listen","🎧 Nghe"]);
  if(d.read)tabs.push(["read","📖 Đọc"]);
  if(d.write)tabs.push(["write","✍️ Viết"]);
  tabs.push(["speak","🗣 Speaking"]);
  if(d.book)tabs.push(["book","📒 Sách (bút)"]);
  tabs.push(["game","🎮 Trò chơi"]);if(yhw(d))tabs.push(["yhw","🌐 Yourhomework"]);tabs.push(["submit","📤 Nộp bài"]);
  const inHub=/\/hw\//.test(location.pathname);
  const back=(CT?`<button class="btn ghost sm" onclick="window.__STBACK?window.__STBACK():history.back()">🏠 Về trang của em</button>`:`<a class="btn ghost sm" href="#">← Danh sách bài</a>${inHub?`<a class="btn ghost sm" href="../index.html#homework">📋 Về giáo án</a>`:""}`);
  $("#app").innerHTML=`<div class="row backbar">${back}</div><div class="card head"><div class="when">Starters · Unit 5 · ${d.day} ${fmtD(d.date)} · khoảng ${tot(d)} phút</div><h1>${esc(d.title)}</h1>${d.shadowZalo?`<div class="zalobig">📹 HÔM NAY QUAY VIDEO GỬI NHÓM ZALO<div class="zs">Quay 2 video: <b>bài nói</b> (bước ②) và <b>shadowing</b> (bước ③) trong tab 🗣 Speaking. Bố mẹ giúp con quay và gửi vào nhóm Zalo của lớp nhé!</div></div>`:""}
   ${ME?`<div class="muted">Bài của <b>${esc(ME)}</b></div>`:`<div class="row"><b>Tên của em:</b> <input id="nm" value="${esc(LS.get("u4name",""))}" placeholder="Viết tên em"></div>`}</div>
   <nav class="tabs" id="tabs">${tabs.map(([k,t],i)=>`<button data-tab="${k}" class="${i?"":"on"}">${t}${d.mins&&d.mins[k]?`<small>${d.mins[k]}′</small>`:""}<i class="bad" hidden></i></button>`).join("")}</nav>
   ${tabs.map(([k],i)=>`<section class="pane" id="pane-${k}" ${i?"hidden":""}></section>`).join("")}
   <div class="navrow"><button class="btn ghost" id="prevT">← Trước</button><button class="btn" id="nextT">Tiếp →</button></div>`;
  if($("#nm"))$("#nm").oninput=e=>LS.set("u4name",e.target.value);
  $$("#tabs button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
  $("#prevT").onclick=()=>step(-1);$("#nextT").onclick=()=>step(1);
  if(hasV)paneVocab(d);paneEx(d);
  if(d.listen)paneListen(d);if(d.read)paneRead(d);paneSpeak(d);if(d.write)paneWrite(d);if(d.book)paneBook(d);
  paneGame(d);if(yhw(d))paneYhw(d);paneSubmit(d);
}
function showTab(k){$$("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab==k));$$(".pane").forEach(p=>p.hidden=p.id!="pane-"+k);window.scrollTo({top:$("#tabs").offsetTop-6,behavior:"smooth"});if(k=="submit")refreshSubmit()}
function step(d){const bs=$$("#tabs button"),i=bs.findIndex(b=>b.classList.contains("on"));const j=Math.max(0,Math.min(bs.length-1,i+d));showTab(bs[j].dataset.tab)}

/* ---- Từ vựng ---- */
function paneVocab(d){const card=(w,pre)=>`<div class="vcard${pre?" pre":""}" data-say="${esc(w)}">${IMG[w]?`<img src="${IMG[w]}" alt="">`:""}<b>${esc(w)}</b><span>${esc(VI[w]||"")}</span>${pre?`<input class="inl sp" data-w="${esc(w)}" placeholder="viết lại" value="${esc((STATE["pre_"+w]||{}).v||"")}" autocomplete="off" autocapitalize="off"><i class="fbp"></i>`:""}</div>`;
 $("#pane-vocab").innerHTML=`${d.vocab?`<div class="card"><h2>📚 Từ vựng hôm nay <small class="muted">bấm thẻ để nghe · đọc to theo 2 lần</small></h2><div class="vgrid">${d.vocab.map(w=>card(w)).join("")}</div></div>`:""}
 ${d.pre&&d.pre.length?`<div class="card"><h2>⭐ Từ học trước <small class="muted">tuần sau mới học trên lớp · nhớ nghĩa + tập viết đúng chính tả</small></h2><p class="small muted">Bấm thẻ nghe 3 lần, nhìn chữ, rồi <b>che chữ lại</b> và viết vào ô. Viết thêm mỗi từ 2 lần vào vở.</p><div class="vgrid">${d.pre.map(w=>card(w,1)).join("")}</div></div>`:""}`;
 $$("#pane-vocab .vcard").forEach(b=>b.onclick=e=>{if(e.target.tagName!="INPUT")say(b.dataset.say)});
 $$("#pane-vocab .sp").forEach(inp=>inp.oninput=()=>{const w=inp.dataset.w,g=norm(inp.value)===norm(w);STATE["pre_"+w]={v:inp.value};saveState();inp.nextElementSibling.textContent=inp.value?(g?"✓":""):"";inp.classList.toggle("okb",g)})}

/* ---- Bài tập (chấm từng câu khi bấm Kiểm tra) ---- */
let QN=0;
function qHTML(it,key,n){
  const v=(STATE[key]||{}).v??"";const img=it.img?`<img class="qi" src="${it.img}" alt="">`:"";
  const L=it.t=="mc"||it.t=="odd"||it.t=="multi";const cs=String(v).split(",");
  const sel=(opts,cur)=>`<div class="opts${L?" abcd":""}">${opts.map((o,i)=>`<button type="button" data-o="${i}" class="${(it.t=="multi"?cs.includes(String(i)):String(cur)===String(i))?"sel":""}">${L?`<b class="lt">${"ABCD"[i]}.</b> `:""}${esc(o)}</button>`).join("")}</div>`;
  const ddsel=`<select class="dd"><option value="">Chọn</option>${(it.o||[]).map(o=>`<option${o===v?" selected":""}>${esc(o)}</option>`).join("")}</select>`;
  let body="";
  if(it.t=="mc")body=`${img}<div class="q">${hl(it.q)}</div>${sel(it.o,v)}`;
  else if(it.t=="gap"){const p=esc(it.q).replace("___",`<input class="inl" value="${esc(v)}" autocomplete="off" autocapitalize="off">`);body=`${img}${it.box?`<div class="wbox">${it.box.map(esc).join(" · ")}</div>`:""}<div class="q">${p.includes("<input")?p:p+` <input class="inl" value="${esc(v)}">`}</div>`}
  else if(it.t=="pic")body=`<img class="qi big" src="${IMG[it.w]}" alt=""><div class="q">Nhìn hình, viết từ: <input class="inl" value="${esc(v)}" autocomplete="off" autocapitalize="off"> <small class="muted">(${it.w.length} chữ cái, bắt đầu bằng <b>${it.w[0]}</b>)</small></div>`;
  else if(it.t=="tr")body=`<div class="q">🇻🇳 Dịch sang tiếng Anh: <b>${esc(it.vi)}</b></div><input class="wide" value="${esc(v)}" autocomplete="off" autocapitalize="off">`;
  else if(it.t=="odd")body=`<div class="q">Odd one out.</div>${sel(it.o,v)}`;
  else if(it.t=="multi")body=`<div class="q">${esc(it.q)}</div>${sel(it.o,v)}`;
  else if(it.t=="miss")body=`<div class="q miss">${esc(it.w.slice(0,it.i))}<input class="inl one" maxlength="1" value="${esc(v)}" autocomplete="off" autocapitalize="off">${esc(it.w.slice(it.i+1))}</div>`;
  else if(it.t=="dd")body=`<div class="q">${it.q.includes("___")?hl(it.q).replace("<span class='blank'>___</span>",ddsel):esc(it.q)+" → "+ddsel}</div>`;
  else if(it.t=="hint")body=`<div class="q">${esc(it.q)}</div><div class="hintw"><input class="inl lt8" maxlength="${it.a.length}" style="width:${it.a.length*1.15+1.2}em" value="${esc(v)}" autocomplete="off" autocapitalize="off"> <small class="muted">(${it.a.length} chữ cái)</small></div>`;
  else if(it.t=="ordp"){const sh=shuffle(it.p.map((x,i)=>i),hash(it.p[0])+5);const got=v?v.split("|"):[];body=`<div class="q">Bấm lần lượt từng câu theo đúng thứ tự:</div><div class="tiles col">${sh.map(i=>`<button type="button" class="tile" ${got.includes(it.p[i])?"disabled":""}>${esc(it.p[i])}</button>`).join("")}</div><ol class="built olist">${got.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><button type="button" class="btn ghost sm clr">↺ Xếp lại</button>`}
  else if(it.t=="ord"){const w=shuffle(it.s.replace(/[.?!]$/,"").split(" "),hash(it.s)+3);const ep=(it.s.match(/[.?!]$/)||["."])[0];body=`<div class="q">Sắp xếp thành câu đúng: <span class="muted small">(câu kết thúc bằng dấu <b class="r">${ep}</b>)</span></div><div class="tiles">${w.map(x=>`<button type="button" class="tile">${esc(x)}</button>`).join("")}<span class="tile endp">${ep}</span></div><div class="built" data-p="${ep}">${esc(v)}</div><button type="button" class="btn ghost sm clr">↺ Xếp lại</button>`}
  else if(it.t=="tf")body=`${it.img?`<img class="qi" src="${it.img}" alt="">`:""}<div class="q">${esc(it.s)}</div>${sel(["True","False"],v)}`;
  else if(it.t=="qa")body=`${img}<div class="q">${hl(it.q).replace("___",`<input class="inl" value="${esc(v)}" autocomplete="off" autocapitalize="off">`)}</div>`;
  return `<div class="ex" data-k="${key}" data-n="${n}"><span class="no">${n}</span><div class="exb">${body}<div class="fb"></div></div></div>`}
const hl=s=>esc(s).replace(/___/g,"<span class='blank'>___</span>");
function answerOf0(it){return it.o[typeof it.a=="number"?it.a:it.o.indexOf(it.a)]}
function answerOf(it){if(it.t=="miss")return it.w;if(it.t=="dd")return it.a;if(it.t=="multi")return it.a.map(i=>"ABCD"[i]+". "+it.o[i]).join(" + ");if(it.t=="ordp")return it.p.join(" → ");if(it.t=="hint")return it.a;if(it.t=="mc"||it.t=="odd")return it.o[typeof it.a=="number"?it.a:it.o.indexOf(it.a)];if(it.t=="tf")return it.ok?"True":"False";if(it.t=="mc"||it.t=="odd")return "ABCD"[it.o.indexOf(answerOf0(it))]+". "+answerOf0(it);if(it.t=="ord")return it.s;if(it.t=="pic")return it.w;return first(it.a)}
function grade1(it,v){if(v===""||v==null)return null;
  if(it.t=="miss")return norm(v)===it.w[it.i]; if(it.t=="dd")return v===it.a; if(it.t=="multi")return v===it.a.join(","); if(it.t=="ordp")return v===it.p.join("|"); if(it.t=="hint")return ok(it.a,v);
  if(it.t=="mc")return +v===it.a; if(it.t=="odd")return it.o[+v]===it.a; if(it.t=="tf")return (+v===0)===it.ok;
  if(it.t=="ord")return norm(v)===norm(it.s); if(it.t=="pic")return ok(it.a,v); return ok(it.a,v)}
function mountItems(root,items,prefix,start){
  root.innerHTML=items.map((it,i)=>qHTML(it,prefix+i,(start||0)+i+1)).join("");
  root.querySelectorAll(".ex").forEach((el,i)=>{const it=items[i],key=el.dataset.k;
    const setv=v=>{STATE[key]={v,ok:null};saveState();el.classList.remove("good","no");el.querySelector(".fb").innerHTML=""};
    el.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{if(it.t=="multi"){b.classList.toggle("sel");const on=[...el.querySelectorAll(".opts button.sel")].map(x=>x.dataset.o).sort();setv(on.join(","));return}el.querySelectorAll(".opts button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");setv(b.dataset.o)});
    el.querySelectorAll("select.dd").forEach(sl=>sl.onchange=()=>setv(sl.value));
    if(it.t=="ordp"){const ol=el.querySelector(".olist");el.querySelectorAll(".tile").forEach(t=>t.onclick=()=>{if(t.disabled)return;t.disabled=true;ol.insertAdjacentHTML("beforeend",`<li>${esc(t.textContent)}</li>`);setv([...ol.children].map(li=>li.textContent).join("|"))});
      el.querySelector(".clr").onclick=()=>{ol.innerHTML="";el.querySelectorAll(".tile").forEach(t=>t.disabled=false);setv("")}}
    el.querySelectorAll("input").forEach(inp=>inp.oninput=()=>setv(inp.value));
    if(it.t=="ord"){const built=el.querySelector(".built");el.querySelectorAll(".tile").forEach(t=>t.onclick=()=>{if(t.disabled)return;t.disabled=true;const s=(built.textContent?built.textContent+" ":"")+t.textContent;built.textContent=s;setv(s)});
      el.querySelector(".clr").onclick=()=>{built.textContent="";el.querySelectorAll(".tile").forEach(t=>t.disabled=false);setv("")}}
    if(STATE[key]&&STATE[key].ok!=null)showFb(el,it,STATE[key].ok)})}
function showFb(el,it,good){el.classList.toggle("good",good);el.classList.toggle("no",!good);
  el.querySelector(".fb").innerHTML=good?`<span class="okc">✓ Correct!</span>`:`<span class="noc">✗</span> Answer: <b class="ans">${esc(answerOf(it))}</b>${it.vi?` <span class="muted">(${esc(it.vi)})</span>`:""}`}
function checkBlock(root,items,prefix){let s=0,t=0,miss=0;root.querySelectorAll(".ex").forEach((el,i)=>{const it=items[i],key=prefix+i,st=STATE[key]||{};const g=grade1(it,st.v);t++;if(g==null){miss++;return}STATE[key]={v:st.v,ok:g};if(g)s++;showFb(el,it,g)});saveState();return {s,t,miss}}
function blockUI(pane,title,items,prefix,extra){
  pane.innerHTML=`<div class="card"><h2>${title}</h2>${extra||""}<div class="exlist"></div><div class="row"><button class="btn" data-chk>✅ Kiểm tra</button><span class="res"></span></div></div>`;
  const list=pane.querySelector(".exlist");mountItems(list,items,prefix);
  pane.querySelector("[data-chk]").onclick=()=>{const r=checkBlock(list,items,prefix);pane.querySelector(".res").innerHTML=r.miss?`<span class="noc">Còn ${r.miss} câu chưa làm.</span>`:`<b>${r.s}/${r.t}</b> câu đúng ${r.s==r.t?"🎉":"· xem đáp án đỏ và sửa vào vở"}`;markTabs()}}
function paneEx(d){if(d.ws)return paneWS(d);blockUI($("#pane-ex"),"✏️ Bài tập <small class='muted'>làm hết rồi bấm Kiểm tra</small>",d.ex,"ex",d.rule?`<div class="rule">${d.rule}</div>`:"")}

/* ---- Nghe ---- */
function paneListen(d){const P=$("#pane-listen");P.innerHTML=`<div class="card"><h2>🎧 Nghe <small class="muted">bấm 🔊 nghe bao nhiêu lần cũng được</small></h2><div id="lsec"></div><div class="row"><button class="btn" id="lchk">✅ Kiểm tra phần nghe</button><span class="res"></span></div></div>`;
 const box=$("#lsec");d.listen.forEach((L,si)=>{const sec=document.createElement("div");sec.className="lpart";sec.innerHTML=`<h3>${si+1}. ${esc(L.h)}</h3>`;box.appendChild(sec);listenPart(sec,L,"l"+si)});
 $("#lchk").onclick=()=>{let s=0,t=0,miss=0;d.listen.forEach((L,si)=>{const r=gradeListen(L,"l"+si);s+=r.s;t+=r.t;miss+=r.miss});P.querySelector(".res").innerHTML=miss?`<span class="noc">Còn ${miss} chỗ chưa làm.</span>`:`<b>${s}/${t}</b> đúng`;markTabs()}}
function sbtn(t,lbl){return `<button type="button" class="btn blue sm" data-say="${esc(t)}">🔊 ${lbl||"Nghe"}</button>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-say]");if(b&&!b.classList.contains("vcard"))say(b.dataset.say)});
function picBox(w,i,sel){return `<button type="button" class="pbox ${sel?"sel":""}" data-o="${i}">${IMG[w]?`<img src="${IMG[w]}" alt="">`:`<b>${esc(w)}</b>`}<span class="tag">${"ABC"[i]||i+1}</span></button>`}
function listenPart(sec,L,key){
  const st=k=>(STATE[k]||{}).v;
  if(L.k=="tick"){sec.innerHTML+=L.items.map((it,i)=>`<div class="lrow" data-k="${key}_${i}"><span class="no">${i+1}</span>${sbtn(it.say)}<div class="pics">${it.o.map((w,j)=>picBox(w,j,String(st(key+"_"+i))===String(j))).join("")}</div><div class="fb"></div></div>`).join("");
    sec.querySelectorAll(".lrow").forEach(r=>r.querySelectorAll(".pbox").forEach(b=>b.onclick=()=>{r.querySelectorAll(".pbox").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");STATE[r.dataset.k]={v:b.dataset.o};saveState()}))}
  if(L.k=="abc"){sec.innerHTML+=L.items.map((it,i)=>`<div class="lrow" data-k="${key}_${i}"><span class="no">${i+1}</span>${sbtn(it.say)}<div><div class="q">${esc(it.q)}</div><div class="opts">${it.o.map((o,j)=>`<button type="button" data-o="${j}" class="${String(st(key+"_"+i))===String(j)?"sel":""}"><b>${"ABC"[j]}</b> ${esc(o)}</button>`).join("")}</div></div><div class="fb"></div></div>`).join("");
    sec.querySelectorAll(".lrow").forEach(r=>r.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{r.querySelectorAll(".opts button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");STATE[r.dataset.k]={v:b.dataset.o};saveState()}))}
  if(L.k=="write"){sec.innerHTML+=L.items.map((it,i)=>`<div class="lrow" data-k="${key}_${i}"><span class="no">${i+1}</span>${sbtn(it.say)}<input class="${it.sent?"wide":"inl"}" value="${esc(st(key+"_"+i)||"")}" autocomplete="off" autocapitalize="off"><div class="fb"></div></div>`).join("");
    sec.querySelectorAll(".lrow input").forEach(inp=>inp.oninput=()=>{STATE[inp.closest(".lrow").dataset.k]={v:inp.value};saveState()})}
  if(L.k=="match"){const ord=shuffle(L.o.map((w,i)=>i),hash(key)+1);
    sec.innerHTML+=`${sbtn(L.say.join(" ... "),"Nghe cả bài")} <span class="muted small">hoặc nghe từng người:</span><div class="mgrid">${L.people.map((p,i)=>`<div class="lrow" data-k="${key}_${i}"><button type="button" class="who" data-say="${esc(L.say[i])}"><img src="${IMG[p]}" alt=""><b>${esc(p)}</b>🔊</button><span>→</span><select><option value="">chọn</option>${ord.map((j,x)=>`<option value="${j}" ${String(st(key+"_"+i))===String(j)?"selected":""}>${"ABCDE"[x]}</option>`).join("")}</select><div class="fb"></div></div>`).join("")}</div>
     <div class="pics">${ord.map((j,x)=>`<div class="pbox"><img src="${IMG[L.o[j]]}" alt=""><span class="tag">${"ABCDE"[x]}</span></div>`).join("")}</div>`;
    sec.querySelectorAll("select").forEach(s=>s.onchange=()=>{STATE[s.closest(".lrow").dataset.k]={v:s.value};saveState()})}
  if(L.k=="num"){sec.innerHTML+=`${sbtn(L.say.join(" ... "),"Nghe cả bài")}<div class="pics">${L.o.map((w,i)=>`<div class="pbox lrow" data-k="${key}_${i}"><img src="${IMG[w]}" alt=""><select><option value="">số</option>${[1,2,3,4].map(n=>`<option ${String(st(key+"_"+i))===String(n)?"selected":""}>${n}</option>`).join("")}</select><div class="fb"></div></div>`).join("")}</div>`;
    sec.querySelectorAll("select").forEach(s=>s.onchange=()=>{STATE[s.closest(".lrow").dataset.k]={v:s.value};saveState()})}
  if(L.k=="fill"){let n=0;sec.innerHTML+=`${sbtn(L.say)}<div class="para">${esc(L.text).replace(/\((\d)\) ___/g,(m,d)=>{const i=n++;return `<span class="lrow inlw" data-k="${key}_${i}">(${d}) <input class="inl" value="${esc(st(key+"_"+i)||"")}" autocomplete="off" autocapitalize="off"><span class="fb"></span></span>`})}</div>`;
    sec.querySelectorAll(".lrow input").forEach(inp=>inp.oninput=()=>{STATE[inp.closest(".lrow").dataset.k]={v:inp.value};saveState()})}
  if(L.k=="tf"){sec.innerHTML+=`${sbtn(L.say)}`+L.items.map(([s,v],i)=>`<div class="lrow" data-k="${key}_${i}"><span class="no">${i+1}</span><div class="q">${esc(s)}</div><div class="opts">${["True","False"].map((o,j)=>`<button type="button" data-o="${j}" class="${String(st(key+"_"+i))===String(j)?"sel":""}">${o}</button>`).join("")}</div><div class="fb"></div></div>`).join("");
    sec.querySelectorAll(".lrow").forEach(r=>r.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{r.querySelectorAll(".opts button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");STATE[r.dataset.k]={v:b.dataset.o};saveState()}))}
}
function listenAnswers(L){if(L.k=="tick")return L.items.map(it=>({a:String(it.a),show:it.o[it.a],q:it.say}));if(L.k=="abc")return L.items.map(it=>({a:String(it.a),show:it.o[it.a],q:it.q}));
  if(L.k=="write")return L.items.map(it=>({a:it.a,txt:1,show:first(it.a),q:"Nghe viết từ"}));if(L.k=="match")return L.a.map((j,i)=>({a:String(j),show:L.o[j],q:L.people[i]}));
  if(L.k=="num")return L.a.map((j,i)=>({a:String(j+1),show:String(j+1),q:L.o[i]}));if(L.k=="fill")return L.a.map((a,i)=>({a,txt:1,show:first(a),q:"chỗ ("+(i+1)+")"}));
  if(L.k=="tf")return L.items.map(([s,v])=>({a:v?"0":"1",show:v?"True":"False",q:s}))}
function gradeListen(L,key){let s=0,t=0,miss=0;listenAnswers(L).forEach((A,i)=>{const k=key+"_"+i,v=(STATE[k]||{}).v;const row=document.querySelector(`[data-k="${k}"]`);t++;
  if(v==null||v===""){miss++;return}const g=A.txt?ok(A.a,v):String(v)===A.a;STATE[k]={v,ok:g};if(g)s++;
  if(row){row.classList.toggle("good",g);row.classList.toggle("no",!g);const fb=row.querySelector(".fb");if(fb)fb.innerHTML=g?"<span class='okc'>✓</span>":`<span class="noc">✗</span> <b class="ans">${esc(A.show)}</b>`}});saveState();return {s,t,miss}}

/* ---- Đọc ---- */
function paneRead(d){const R=d.read,P=$("#pane-read");
 P.innerHTML=`<div class="card"><h2>📖 ${esc(R.title)}</h2><div class="reading">${R.img?`<img src="${R.img}" alt="">`:""}<p>${esc(R.text)}</p></div><div class="row">${sbtn(R.text,"Nghe cô đọc mẫu")}</div>
 <h3>Trả lời câu hỏi (đọc xong mới làm)</h3><div class="exlist"></div><div class="row"><button class="btn" data-chk>✅ Kiểm tra</button><span class="res"></span></div>
 ${R.aloud?recBlock("read","📢 Đọc to cả bài","Đọc to cả bài 2 lần. Bấm 🎤 thu âm lần đọc tốt nhất rồi gửi cô."):""}</div>`;
 const list=P.querySelector(".exlist");mountItems(list,R.qs,"rq");
 P.querySelector("[data-chk]").onclick=()=>{const r=checkBlock(list,R.qs,"rq");P.querySelector(".res").innerHTML=r.miss?`<span class="noc">Còn ${r.miss} câu chưa làm.</span>`:`<b>${r.s}/${r.t}</b> đúng`;markTabs()};
 if(R.aloud)mountRec(P,"read")}

/* ---- Nói: câu hỏi + cấu trúc + câu mẫu + nút dịch + thu âm ---- */
function spkCard(s,n){return `<div class="spk"><div class="sq"><span class="no">${n}</span><b>${esc(s.q)}</b> ${sbtn(s.q,"")}<button type="button" class="btn ghost sm" data-tr>🇻🇳 Dịch</button></div>
  <div class="vi" hidden>👉 ${esc(s.vi)}</div>${s.img?`<img class="qi big" src="${s.img}" alt="">`:""}
  <div class="st">🧩 Cấu trúc: <span class="r">${esc(s.st)}</span></div>
  <button type="button" class="btn ghost sm" data-md>💬 Xem câu mẫu</button><div class="md" hidden><b class="ans">${esc(s.m)}</b> ${sbtn(s.m,"")}<div class="vi">🇻🇳 ${esc(s.mv)}</div></div></div>`}
function paneSpeak(d){const P=$("#pane-speak"),C=d.cam,k=C.proj,L=PROJECT.lines;
 const Q=d.spk?d.spk.map(x=>({...x})):[...C.p2.map(x=>({...x,part:"Part 2 · Nhìn tranh trả lời",img:IMG.scene,big:1})),...C.p3.qs.map(x=>({...x,part:"Part 3 · Hỏi về đồ vật",img:C.p3.img})),...C.p4.map(x=>({...x,part:"Part 4 · Nói về em",img:x.img}))];
 let mode="cam",qi=0;
 P.innerHTML=`<div class="card spkwrap"><p class="small" style="margin:0 0 6px">${d.shadow?`<b>Hôm nay em làm 3 bước:</b> ① Speaking hôm nay → ② Bài nói Project → ③ Shadowing. <b class="r">Làm đủ cả 3 bước</b> rồi nộp bài.`:`<b>Hôm nay em làm 2 bước:</b> ① Speaking hôm nay → ② Project. <b class="r">Làm đủ cả 2 bước</b> mới nộp được bài.`}</p>
  <div class="seg steps"><button data-m="cam" class="on">① 🗣 Speaking hôm nay <small>${Q.length} câu</small> <i class="stb" data-sb="speak"></i></button><button data-m="proj">② 📣 Project: ${PROJECT.name} <i class="stb" data-sb="proj"></i></button></div>
  <div id="nextStep"></div>
  <div id="spkBody"></div>
  <div class="recbar" id="recbar"><button type="button" class="btn red" data-r>🎤 Thu âm</button><span class="tm" data-t>0:00</span><audio controls hidden></audio><button type="button" class="btn" data-send hidden>📤 Gửi cô</button><span data-st class="small"></span>
   <label class="chk mini"><input type="checkbox" data-done> Đã nói xong</label></div></div>`;
 if(d.noProj){const pb=P.querySelector('[data-m="proj"]');if(pb)pb.remove();const t=P.querySelector("p.small");if(t)t.innerHTML="<b>Hôm nay:</b> trả lời các câu Speaking, bấm 🎤 thu âm rồi gửi cô. Project quay video Shadowing vào <b>Chủ nhật</b>."}
 if(d.shadow){const pb=P.querySelector('[data-m="proj"]');if(pb){pb.innerHTML='② 📣 Bài nói Project <i class="stb" data-sb="proj"></i>';pb.insertAdjacentHTML('afterend','<button data-m="shadow">③ 🎧 Shadowing <i class="stb" data-sb="shadow"></i></button>')}}
 const body=$("#spkBody");
 function drawCam(){const s=Q[qi];
  body.innerHTML=`<p class="muted small" style="margin:4px 0">Bấm <b>🎤 Thu âm</b> ở thanh dưới một lần, rồi trả lời lần lượt từng câu, bấm <b>Câu tiếp ▶</b>. Hết câu cuối thì bấm ⏹ dừng và gửi cô.</p>
  <div class="qnav"><button class="btn ghost sm" data-pv ${qi?"":"disabled"}>◀</button><div class="dots">${Q.map((x,i)=>`<button class="dot ${i==qi?"on":""}" data-i="${i}">${i+1}</button>`).join("")}</div><button class="btn ghost sm" data-nx ${qi<Q.length-1?"":"disabled"}>▶</button></div>
  <div class="qcard"><div class="part">${s.part}</div>${s.img?`<img class="${s.big?"scene":"qi big"}" src="${s.img}" alt="">`:""}
   <div class="sq"><span class="no">${qi+1}</span><span class="who3 tm">👨 Câu hỏi</span><b class="bigq">${karHTML(s.q)}</b> ${sbtn(s.q,"")} <button type="button" class="btn ghost sm" data-tr>🇻🇳 Dịch</button></div>
   <div class="vi" hidden>👉 ${esc(s.vi)}</div><div class="st">🧩 Cấu trúc: <span class="r">${esc(s.st)}</span></div>
   <button type="button" class="btn ghost sm" data-md>💬 Xem câu mẫu</button><div class="md" hidden><span class="who3 tf">👧 Câu trả lời mẫu</span> <b class="ans2">${karHTML(s.m)}</b> ${sbtn(s.m,"")}<div class="vi">🇻🇳 ${esc(s.mv)}</div></div>
   <div class="row" style="justify-content:flex-end">${qi<Q.length-1?`<button class="btn" data-nx2>Câu tiếp ▶</button>`:`<div class="endbox"><span class="okc">🎉 Hết câu rồi! Bấm ⏹ ở thanh dưới để dừng, nghe lại và Gửi cô.</span><button class="btn pink" data-goproj>Tiếp: ② Project ▶</button></div>`}</div></div>
  ${d.zalo?`<label class="chk"><input type="checkbox" data-zalo ${STATE.zalo?"checked":""}> 🗣 Em đã quay câu trả lời Speaking và gửi lên nhóm Zalo</label>`:""}`;
  body.querySelector("[data-pv]").onclick=()=>{qi--;drawCam()};body.querySelectorAll("[data-nx],[data-nx2]").forEach(b=>b.onclick=()=>{qi++;drawCam();say(Q[qi].q)});
  body.querySelectorAll(".dot").forEach(b=>b.onclick=()=>{qi=+b.dataset.i;drawCam()});
  const gp=body.querySelector("[data-goproj]");if(gp){if(d.noProj)gp.remove();else{if(d.shadow)gp.textContent="Tiếp: ② Bài nói Project ▶";gp.onclick=()=>goMode("proj")}}
  body.querySelector("[data-tr]").onclick=()=>{const v=body.querySelector(".sq+.vi");v.hidden=!v.hidden};
  const md=body.querySelector("[data-md]");md.onclick=()=>{const m=md.nextElementSibling;m.hidden=!m.hidden;md.textContent=m.hidden?"💬 Xem câu mẫu":"🙈 Ẩn câu mẫu"};
  const z=body.querySelector("[data-zalo]");if(z)z.onchange=()=>{STATE.zalo=z.checked;saveState()}}
 /* ---- Project: chọn mức → A. Bài nói (Mức 1 mẫu câu / Mức 2 Project trên lớp) + B. Shadowing (cả 2 mức) ---- */
 /* Shadowing theo video cô chọn cho từng mức (SHV, SHPLAN trong data.js) */
 const mmss=x=>Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0");
 function playList(list,gap){let my=++window.__plRun,n=0;const nx=()=>{if(my!=window.__plRun||n>=list.length)return;if(!playAud(list[n++],()=>setTimeout(nx,gap)))nx()};nx()}
 window.__plRun=window.__plRun||0;
 function hideBtn(sel){return `<button type="button" class="btn ghost sm" data-hide="${sel}">🙈 Che / hiện câu</button>`}
 const shPlan=lv=>(SHPLAN[lv]||[])[k]||null;
 function shLink(V,t){return V.yt?`https://www.youtube.com/watch?v=${V.yt}&t=${Math.floor(t)}s`:V.url}
 function shadowHTML(lv){const P=shPlan(lv);if(!P)return "";const [vk,segs,zalo]=P,V=SHV[vk];
  return `<div class="pstep"><h3>🎧 Shadowing${SLV>0?"":` <small class="muted">${lv=="1"?"Mức 1":"Mức 2"}</small>`}</h3>
  <div class="label"><b>Video: ${esc(V.name)}</b> <span class="small muted">(${esc(V.by)}${V.len?" · "+V.len:""})</span><br>
  <span class="small">Video có chữ trên màn hình: em vừa nghe vừa nhìn chữ.${V.yt?" Bấm nút <b>CC</b> trên YouTube nếu chưa thấy chữ.":""}</span></div>
  <div class="label"><b>Hôm nay luyện:</b>
   <div class="row" style="margin-top:6px">${segs.map(g=>`<a class="btn pink" href="${shLink(V,V.seg[g][1])}" target="_blank" rel="noopener">▶ ${esc(V.seg[g][0])}${V.yt?` <small>⏱ ${mmss(V.seg[g][1])}</small>`:""}</a>`).join(" ")}</div>
   ${V.pdf?`<div class="small" style="margin-top:6px">📄 <a href="${V.pdf}" target="_blank" rel="noopener">Xem lời câu chuyện (British Council)</a></div>`:""}
   <ol style="margin:6px 0 0 18px;padding:0"><li>Bấm nút trên để mở video, xem và nghe 1 lần.</li><li>Xem lại: nghe 1 câu thì <b>dừng video</b>, nói lại y hệt (giọng, chỗ nhấn, chỗ lên giọng).</li><li>Nói đuổi theo video không dừng, 2 lần.</li><li>Bấm 🎤 ở thanh dưới cùng, thu âm lần tốt nhất rồi <b>Gửi cô</b>.</li></ol>
   ${zalo&&d.shadowZalo?`<div class="small r" style="margin-top:6px"><b>📹 Hôm nay quay video: ${esc(zalo)}.</b></div>`:""}</div>
  <div class="label small">🌟 <b>Nâng cao:</b> ${PROJECT.adv}</div></div>`}
 function lv1HTML(){const L=PROJECT.lv1[k],items=L.items;
  return `<div class="pstep"><h3>🗣 Bài nói${SLV>0?"":" · Mức 1"} <small class="muted">nói theo mẫu câu trên lớp</small></h3>
  <div class="label"><b>Mẫu câu hôm nay:</b> <b class="r" style="font-size:1.15em">${esc(L.frame)}</b><div class="small muted">${esc(L.vi)}</div>
  <ol style="margin:6px 0 0 18px;padding:0"><li>Nhìn tranh, bấm 🔊 nghe câu mẫu, nhìn <b>chữ chạy</b>.</li><li>Nói theo <b>3 lần</b>, to và rõ.</li>${L.about?`<li>Thay từ để nói về <b>em</b>: tên em, quần áo của em.</li>`:`<li>Bấm 🙈 che câu, nhìn tranh tự nói cả 5 câu.</li>`}<li>Bấm 🎤 ở thanh dưới cùng, thu âm ${L.about?"5 câu về em":"5 câu"} rồi <b>Gửi cô</b>.</li></ol>
  <div class="small" style="margin-top:4px"><b class="tm">Chữ xanh: câu hỏi (giọng nam)</b> · <b class="tf">Chữ hồng: câu trả lời (giọng nữ)</b></div></div>
  <div class="row"><button type="button" class="btn blue" data-l1all>▶ Nghe cả 5 câu</button> <button type="button" class="btn ghost sm" data-sstop>⏹ Dừng</button> ${hideBtn(".l1grid .kar")}</div>
  <div class="l1grid">${items.map(([w,t,mk,w2])=>`<div class="l1c">
   <div class="l1i">${IMG[w]?`<img src="${IMG[w]}" alt="" style="width:${w2?72:110}px;height:${w2?72:110}px">`:""}${mk&&!w2?`<b style="font-size:30px;color:${mk=="✓"?"#2E9D46":"#E53935"}">${mk}</b>`:""}${w2&&IMG[w2]?`${mk=="→"?`<b style="color:#2B79BD;font-size:26px">➜</b>`:`<b style="color:#E53935;font-size:24px">✗</b>`}<img src="${IMG[w2]}" alt="" style="width:72px;height:72px">`:""}</div>
   <div class="l1t">${karHTML(t)}</div><button type="button" class="btn blue sm" data-say="${esc(t)}">🔊 Nghe</button></div>`).join("")}</div></div>`}
 function class2HTML(){const C=PROJECT.class2,F=C.focus[k]||[];
  return `<div class="pstep"><h3>🗣 Bài nói${SLV>0?"":" · Mức 2"} <small class="muted">Project trên lớp</small></h3>
  <div class="label"><b>Project: ${esc(C.name)}</b> · nói về em và quần áo của em, giống bài trên lớp.<br><span class="small">Hôm nay nói các phần đóng khung đỏ. Thay ___ bằng thông tin của em. Câu mẫu là của bạn Lucy.</span></div>
  <img class="scene" src="${C.img}" alt="Mindmap Me and My Friend">
  <div class="row"><button type="button" class="btn blue" data-c2all>▶ Nghe cả bài mẫu</button> <button type="button" class="btn ghost sm" data-sstop>⏹ Dừng</button> ${hideBtn(".c2 .kar")}</div>
  <div class="c2">${C.parts.map((x,i)=>`<div class="c2p ${F.includes(i)?"on":"off"}"><div class="small"><b>${esc(x.tag)}</b>${F.includes(i)?"":` <span class="muted">(học ở Buổi ${x.from})</span>`}</div>
   <div class="st">🧩 <span class="r">${esc(x.st)}</span></div><div class="c2m">${karHTML(x.m)} <button type="button" class="btn blue sm" data-say="${esc(x.m)}">🔊</button></div></div>`).join("")}</div>
  <p class="small muted">Bấm 🎤 ở thanh dưới cùng, nói cả bài của em rồi <b>Gửi cô</b>.</p></div>`}
 function lvKey(){return "ny_lv_"+(ME||LS.get("u4name","")||"")}
 /* Học sinh mở từ Sổ tay: level lấy ở Google Sheet, tab Học sinh, em chỉ thấy bài của mình. Cô mở xem, hoặc không đọc được Sheet: hiện 2 nút chọn mức. */
 function getLv(){if(SLV>0)return String(SLV);try{return localStorage.getItem(lvKey())||""}catch(e){return ""}}
 window.__lvDraw=()=>{if(d.shadow&&DAY===d){if(mode=="proj")drawShadow();else if(mode=="shadow")drawShadow3()}};
 function drawShadow(){if(SLV<0){body.innerHTML=`<p class="muted">⏳ Đang mở bài của em…</p>`;return}const own=SLV>0,lv=getLv();
  const vid1=PROJECT.lv1[k].about?"5 câu về em":"5 câu mẫu hôm nay",z1=(shPlan("1")||[])[2]||"",z2=(shPlan("2")||[])[2]||"";
  const top=`${d.shadowZalo?`<div class="zalobig">📹 HÔM NAY EM PHẢI QUAY VIDEO<br>VÀ GỬI LÊN NHÓM ZALO<div class="zs">Quay 2 video: <b>bài nói</b> ở bước ② (${own?(lv==="1"?vid1:"Project Me and My Friend"):`Mức 1: ${vid1} · Mức 2: Project Me and My Friend`}) và <b>shadowing</b> ở bước ③.<br>Bố mẹ giúp con quay và gửi video vào nhóm Zalo của lớp nhé!</div></div>`:""}
  ${own?"":`<div class="label"><b>Chọn mức của em</b> <span class="small muted">(làm theo mức cô đã giao)</span>
  <div class="row" style="margin-top:6px"><button type="button" class="btn ${lv==="1"?"blue":"ghost"}" data-lv="1">⭐ Mức 1 · Nói theo mẫu câu</button> <button type="button" class="btn ${lv==="2"?"blue":"ghost"}" data-lv="2">⭐⭐ Mức 2 · Nói Project</button></div>
  ${lv?"":`<p class="small" style="margin:6px 0 0"><b>Mức 1:</b> nói 5 câu theo mẫu câu trên lớp. <b>Mức 2:</b> nói bài Project Me and My Friend. Shadowing ở bước ③. Em chọn mức để bắt đầu.</p>`}</div>`}`;
  body.innerHTML=top+(lv?(lv==="1"?lv1HTML():class2HTML())+`<div class="row" style="justify-content:flex-end"><button type="button" class="btn pink" data-go3>Tiếp: ③ Shadowing ▶</button></div>`:"");
  body.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{try{localStorage.setItem(lvKey(),b.dataset.lv)}catch(e){}drawShadow()});
  if(!lv)return;
  body.querySelectorAll("[data-sstop]").forEach(b=>b.onclick=()=>{window.__plRun++;stopAud()});
  body.querySelectorAll("[data-hide]").forEach(b=>b.onclick=()=>body.querySelectorAll(b.dataset.hide).forEach(e=>e.style.visibility=e.style.visibility=="hidden"?"":"hidden"));
  const a1=body.querySelector("[data-l1all]");if(a1)a1.onclick=()=>playList(PROJECT.lv1[k].items.map(x=>x[1]),2500);
  const a2=body.querySelector("[data-c2all]");if(a2){const C=PROJECT.class2,F=C.focus[k]||[];a2.onclick=()=>playList(F.map(i=>C.parts[i].m),1500)}
  const g3=body.querySelector("[data-go3]");if(g3)g3.onclick=()=>goMode("shadow");
  const c=body.querySelector("[data-shadow]");if(c)c.onchange=()=>{STATE.shadow=c.checked;saveState()}}
 function lvPick(lv){return SLV>0?"":`<div class="label"><b>Chọn mức của em</b> <span class="small muted">(làm theo mức cô đã giao)</span>
  <div class="row" style="margin-top:6px"><button type="button" class="btn ${lv==="1"?"blue":"ghost"}" data-lv="1">⭐ Mức 1</button> <button type="button" class="btn ${lv==="2"?"blue":"ghost"}" data-lv="2">⭐⭐ Mức 2</button></div></div>`}
 function drawShadow3(){if(SLV<0){body.innerHTML=`<p class="muted">⏳ Đang mở bài của em…</p>`;return}const lv=getLv(),z1=(shPlan("1")||[])[2]||"",z2=(shPlan("2")||[])[2]||"";
  body.innerHTML=`${d.shadowZalo?`<div class="zalobig">📹 HÔM NAY QUAY VIDEO SHADOWING<br>GỬI LÊN NHÓM ZALO<div class="zs">${SLV>0?"Quay: "+esc(lv==="1"?z1:z2):`Mức 1: ${esc(z1)} · Mức 2: ${esc(z2)}`}.<br>Nhớ gửi cả video bài nói ở bước ②. Bố mẹ giúp con quay và gửi nhé!</div></div>`:""}`+lvPick(lv)+(lv?shadowHTML(lv)+(d.shadowZalo?`<label class="chk"><input type="checkbox" data-shadow ${STATE.shadow?"checked":""}> 🎬 Em đã quay 2 video (bài nói + shadowing) và gửi lên nhóm Zalo</label>`:""):`<p class="small">Em chọn mức để thấy video shadowing hôm nay.</p>`);
  body.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{try{localStorage.setItem(lvKey(),b.dataset.lv)}catch(e){}drawShadow3()});
  const c=body.querySelector("[data-shadow]");if(c)c.onchange=()=>{STATE.shadow=c.checked;saveState()}}
 function drawProj(){if(d.shadow)return drawShadow();const PT=PROJECT.parts,F=(PROJECT.focus[k]||[]);body.innerHTML=`<p class="small">${PROJECT.intro}</p><div class="part">Ngày ${k+1}/${PROJECT.focus.length}</div>
  <div class="label"><b>Hôm nay luyện:</b> ${F.length==PT.length?`<b class="r">cả bài, thu âm khoảng 1 phút</b>`:F.map(i=>`<b class="r">${esc(PT[i].tag)}</b>`).join(" + ")}</div>
  <p class="small muted">Cả bài nói của em (phần đóng khung đỏ là phần luyện hôm nay). Em điền thông tin của em, nói được đến đâu thì nói đến đó, rồi bấm 🎤 ở thanh dưới:</p>
  <ol class="script">${PT.map((x,i)=>`<li style="${F.includes(i)&&F.length<PT.length?"border:2px solid var(--red);border-radius:10px;padding:4px 8px;margin:4px 0":"margin:4px 0"}"><span aria-hidden="true">${esc(x.tag.split(" ")[0])}</span> ${hl(x.st)} <button type="button" class="btn ghost sm" data-pm>💡 Gợi ý</button><span class="md" hidden> <b class="ans">${esc(x.m)}</b> ${sbtn(x.m,"")}</span></li>`).join("")}</ol>
  <div class="label small">🌟 <b>Nâng cao:</b> ${PROJECT.adv}</div>`;
  body.querySelectorAll("[data-pm]").forEach(pm=>pm.onclick=()=>{pm.nextElementSibling.hidden=!pm.nextElementSibling.hidden})}
 const draw=()=>{mode=="cam"?drawCam():mode=="shadow"?drawShadow3():drawProj();rec.bind(mode=="cam"?"speak":mode);upd()};
 function upd(){["speak","proj","shadow"].forEach(k=>{const b=P.querySelector(`[data-sb="${k}"]`);if(!b)return;const dn=!!STATE["rec_"+k];b.textContent=dn?"✓ xong":"chưa làm";b.className="stb "+(dn?"ok":"need")});
  const ns=$("#nextStep");ns.innerHTML=(d.shadow&&mode=="proj"&&STATE.rec_proj&&!STATE.rec_shadow)?`<div class="nudge">👉 Xong bước ②! Còn <b>bước ③ Shadowing</b> nữa nhé. <button class="btn pink sm" data-go3b>Làm Shadowing ▶</button></div>`:(!d.noProj&&mode=="cam"&&STATE.rec_speak&&!STATE.rec_proj)?`<div class="nudge">👉 Xong bước ①! Còn <b>bước ② Project</b> nữa nhé. <button class="btn pink sm" data-goproj2>Làm Project ▶</button></div>`:(mode=="proj"&&!STATE.rec_speak?`<div class="nudge">👈 Em chưa làm <b>bước ① Speaking hôm nay</b>. <button class="btn sm" data-gocam>Về bước ①</button></div>`:"");
  const g3b=ns.querySelector("[data-go3b]");if(g3b)g3b.onclick=()=>goMode("shadow");const a=ns.querySelector("[data-goproj2]");if(a)a.onclick=()=>goMode("proj");const c=ns.querySelector("[data-gocam]");if(c)c.onclick=()=>goMode("cam")}
 function goMode(m){if(rec.busy()){alert("Em bấm ⏹ dừng thu âm trước nhé!");return}mode=m;P.querySelectorAll(".seg button").forEach(x=>x.classList.toggle("on",x.dataset.m==m));draw();P.scrollIntoView({behavior:"smooth"})}
 P.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>goMode(b.dataset.m));window.__goSpk=m=>{if(!rec.busy())goMode(m)};
 const rec=makeRec($("#recbar"),()=>upd());draw()}
function makeRec(bar,onchg){onchg=onchg||(()=>{});const btn=bar.querySelector("[data-r]"),tm=bar.querySelector("[data-t]"),au=bar.querySelector("audio"),snd=bar.querySelector("[data-send]"),stt=bar.querySelector("[data-st]"),dn=bar.querySelector("[data-done]");
 let key="speak",mr=null,chunks=[],blob=null,t0=0,iv=null;const blobs={};
 dn.onchange=()=>{STATE["rec_"+key]=dn.checked;saveState();onchg()};
 const show=()=>{dn.checked=!!STATE["rec_"+key];const b=blobs[key];au.hidden=!b;snd.hidden=!(b&&window.__STREC);if(b)au.src=URL.createObjectURL(b);else au.removeAttribute("src");stt.textContent=STATE["sent_"+key]?"✅ Cô đã nhận.":"";tm.textContent="0:00";btn.textContent="🎤 Thu âm"};
 btn.onclick=async()=>{if(mr&&mr.state=="recording"){mr.stop();return}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(s);mr.ondataavailable=e=>chunks.push(e.data);
   mr.onstop=()=>{clearInterval(iv);s.getTracks().forEach(t=>t.stop());blob=new Blob(chunks,{type:mr.mimeType||"audio/webm"});blobs[key]=blob;STATE["rec_"+key]=true;saveState();show();onchg();stt.textContent=window.__STREC?"Nghe lại, ổn thì bấm Gửi cô.":"Đã thu. Em quay video gửi Zalo nếu cô yêu cầu.";bar.classList.remove("live")};
   mr.start();t0=Date.now();iv=setInterval(()=>{const x=Math.round((Date.now()-t0)/1000);tm.textContent=Math.floor(x/60)+":"+String(x%60).padStart(2,"0")},500);btn.textContent="⏹ Dừng";stt.textContent="🔴 Đang thu…";bar.classList.add("live")}
  catch(e){stt.textContent="Máy chưa cho thu âm. Em quay video gửi Zalo nhé."}};
 snd.onclick=async()=>{const b=blobs[key];if(!b||!window.__STREC)return;snd.disabled=true;stt.textContent="⏳ Đang gửi…";const r=await window.__STREC(b,({speak:"speaking ",proj:"project "}[key])+DAY.id);
  stt.innerHTML=r&&r.ok?"<b class='okc'>✅ Cô đã nhận bản thu âm.</b>":"❌ "+esc((r&&r.msg)||"Chưa gửi được.");snd.disabled=false;if(r&&r.ok){STATE["sent_"+key]=true;saveState()}};
 return {bind(k){key=k;bar.dataset.key=k;show()},busy:()=>mr&&mr.state=="recording"}}
function recBlock(k,h,tip){return `<div class="recbox" data-rec="${k}"><h3>${h}</h3><p class="muted small">${tip}</p><div class="row"><button type="button" class="btn red" data-r>🎤 Bấm để thu âm</button><span data-st class="small"></span></div><audio controls hidden></audio><div class="row"><button type="button" class="btn" data-send hidden>📤 Gửi cô</button></div>
 <label class="chk"><input type="checkbox" data-done ${STATE["rec_"+k]?"checked":""}> Em đã ${k=="read"?"đọc to":"nói"} xong${window.__STREC?"":" (quay video gửi Zalo nếu máy không thu âm được)"}</label></div>`}
function mountRec(P,k){const box=P.querySelector(`[data-rec="${k}"]`);if(!box)return;const btn=box.querySelector("[data-r]"),stt=box.querySelector("[data-st]"),au=box.querySelector("audio"),snd=box.querySelector("[data-send]"),dn=box.querySelector("[data-done]");
 dn.onchange=()=>{STATE["rec_"+k]=dn.checked;saveState()};let mr=null,chunks=[],blob=null;
 btn.onclick=async()=>{if(mr&&mr.state=="recording"){mr.stop();return}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(s);mr.ondataavailable=e=>chunks.push(e.data);
   mr.onstop=()=>{s.getTracks().forEach(t=>t.stop());blob=new Blob(chunks,{type:mr.mimeType||"audio/webm"});au.src=URL.createObjectURL(blob);au.hidden=false;btn.textContent="🎤 Thu lại";stt.textContent="Nghe lại, thấy ổn thì gửi cô.";snd.hidden=!window.__STREC;STATE["rec_"+k]=true;dn.checked=true;saveState()};
   mr.start();btn.textContent="⏹ Dừng";stt.textContent="🔴 Đang thu…"}catch(e){stt.textContent="Máy chưa cho thu âm. Em quay video gửi Zalo nhé."}};
 snd.onclick=async()=>{if(!blob||!window.__STREC)return;snd.disabled=true;stt.textContent="⏳ Đang gửi…";const r=await window.__STREC(blob,({read:"doc to ",speak:"speaking ",proj:"project ",shadow:"shadowing "}[k]||"")+DAY.id);stt.innerHTML=r&&r.ok?"<b class='okc'>✅ Cô đã nhận bản thu âm.</b>":"❌ "+esc((r&&r.msg)||"Chưa gửi được.");snd.disabled=false;if(r&&r.ok){STATE["sent_"+k]=true;saveState()}}}

/* ---- Viết ---- */
function paneWrite(d){const Wt=d.write,P=$("#pane-write");
 P.innerHTML=`<div class="card"><h2>✍️ ${esc(Wt.h)}</h2><div class="wlist">${Wt.items.map((it,i)=>{const key="w"+i,v=(STATE[key]||{}).v||"";
   const pre=it.show=="full"?`<div class="model">Câu mẫu: <b>${esc(it.model)}</b></div>`:it.show=="half"?`<div class="model">Gợi ý: ${hl(it.half)}</div>`:"";
   return `<div class="ex wcard" data-k="${key}"><span class="no">${i}</span><div class="exb"><div class="duo"><img src="${it.img}" alt=""><span class="mark ${it.mark=="✓"?"okc":"noc"}">${it.mark}</span><img src="${it.img2}" alt=""></div>${pre}<input class="wide" value="${esc(it.show=="full"?it.model:v)}" ${it.show=="full"?"readonly":""} autocomplete="off" autocapitalize="off"><div class="fb"></div></div></div>`}).join("")}</div>
 <div class="row"><button class="btn" data-chk>✅ Kiểm tra</button><span class="res"></span></div>
 <div class="para2"><h3>📝 ${Wt.para.h}</h3><ol>${Wt.para.frame.map(f=>`<li>${hl(f)}</li>`).join("")}</ol><button class="btn ghost sm" data-pm>💬 Xem đoạn mẫu</button><div class="md" hidden><b class="ans">${esc(Wt.para.model)}</b></div>
 <label class="chk"><input type="checkbox" data-vo ${STATE.vo?"checked":""}> Em đã viết đoạn văn vào vở (chụp ảnh gửi cô ở phần Nộp bài)</label></div></div>`;
 const its=Wt.items;P.querySelectorAll(".wcard input").forEach((inp,i)=>{if(its[i].show!="full")inp.oninput=()=>{STATE["w"+i]={v:inp.value};saveState()}});
 P.querySelector("[data-pm]").onclick=e=>{const m=e.target.nextElementSibling;m.hidden=!m.hidden};
 P.querySelector("[data-vo]").onchange=e=>{STATE.vo=e.target.checked;saveState()};
 P.querySelector("[data-chk]").onclick=()=>{let s=0,t=0,miss=0;its.forEach((it,i)=>{if(it.show=="full")return;const el=P.querySelector(`[data-k="w${i}"]`),v=(STATE["w"+i]||{}).v;t++;if(!v){miss++;return}const g=ok(it.model,v);STATE["w"+i]={v,ok:g};if(g)s++;
   el.classList.toggle("good",g);el.classList.toggle("no",!g);el.querySelector(".fb").innerHTML=g?"<span class='okc'>✓ Đúng rồi!</span>":`<span class="noc">✗</span> Câu đúng: <b class="ans">${esc(it.model)}</b>`});saveState();
   P.querySelector(".res").innerHTML=miss?`<span class="noc">Còn ${miss} câu chưa viết.</span>`:`<b>${s}/${t}</b> câu đúng`;markTabs()}}

/* ---- Sách bài tập (làm bằng bút) ---- */
function paneBook(d){const B=d.book,P=$("#pane-book");
 P.innerHTML=`<div class="card"><h2>📒 Sách bài tập Get Ready for Starters · trang ${B.p}</h2><div class="label">✏️ Làm bằng bút chì vào sách: ${B.task}</div>
 <a href="bt/p${B.p}.webp" target="_blank" rel="noopener"><img class="bookpg" src="bt/p${B.p}.webp" alt="Trang ${B.p}"></a><p class="muted small">Bấm vào trang sách để phóng to.</p>
 <label class="chk"><input type="checkbox" data-bk ${STATE.book?"checked":""}> Em đã làm xong trang ${B.p} bằng bút</label>
 ${window.__STUP?`<button class="btn ghost" data-up>📸 Chụp ảnh trang sách gửi cô</button>`:`<p class="muted small">Chụp ảnh trang sách gửi vào nhóm Zalo của lớp.</p>`}</div>`;
 P.querySelector("[data-bk]").onchange=e=>{STATE.book=e.target.checked;saveState()};const u=P.querySelector("[data-up]");if(u)u.onclick=()=>window.__STUP()}

/* ---- Trò chơi ---- */
const GN={memory:"🧠 Memory Game",wordsearch:"🔍 Word Search",spell:"🍣 Sushi Spell",quiz:"⚡ Quiz nhanh"};
function paneGame(d){const P=$("#pane-game");P.innerHTML=`<div class="card"><h2>${GN[d.game]} <small class="muted">không tính điểm · chơi khoảng 5 phút</small></h2><div id="gm"></div><div class="row"><button class="btn ghost sm" id="gre">↺ Chơi lại</button></div></div>`;
 const words=d.words.filter(w=>IMG[w]);const go=()=>GAMES[d.game]($("#gm"),words);$("#gre").onclick=go;go()}
const GAMES={
 memory(el,words){const ws=shuffle(words).slice(0,6);const cards=shuffle(ws.flatMap(w=>[{w,k:"i"},{w,k:"t"}]));let open=[],done=0;
  el.innerHTML=`<div class="mem">${cards.map((c,i)=>`<button class="mc" data-i="${i}"><span class="back">?</span><span class="front">${c.k=="i"?`<img src="${IMG[c.w]}" alt="">`:`<b>${esc(c.w)}</b>`}</span></button>`).join("")}</div><p class="res"></p>`;
  el.querySelectorAll(".mc").forEach(b=>b.onclick=()=>{if(b.classList.contains("up")||open.length==2)return;b.classList.add("up");const c=cards[+b.dataset.i];open.push([b,c]);if(c.k=="t")say(c.w);
   if(open.length==2){const [[b1,c1],[b2,c2]]=open;if(c1.w==c2.w&&c1.k!=c2.k){b1.classList.add("ok");b2.classList.add("ok");open=[];if(++done==ws.length)el.querySelector(".res").innerHTML="🎉 Giỏi quá! Em tìm hết rồi."}else setTimeout(()=>{b1.classList.remove("up");b2.classList.remove("up");open=[]},900)}})},
 wordsearch(el,words){const ws=shuffle(words.filter(w=>/^[a-z]+$/.test(w)&&w.length<=9)).slice(0,6).map(w=>w.toUpperCase());const N=10;const g=[...Array(N)].map(()=>Array(N).fill(""));const pos={};
  ws.forEach(w=>{for(let tr=0;tr<200;tr++){const dir=Math.random()<.5?[0,1]:[1,0];const r=Math.floor(Math.random()*(N-(dir[0]?w.length:0))),c=Math.floor(Math.random()*(N-(dir[1]?w.length:0)));let okk=true;for(let i=0;i<w.length;i++){const x=g[r+dir[0]*i][c+dir[1]*i];if(x&&x!=w[i]){okk=false;break}}if(okk){pos[w]=[];for(let i=0;i<w.length;i++){g[r+dir[0]*i][c+dir[1]*i]=w[i];pos[w].push((r+dir[0]*i)*N+c+dir[1]*i)}break}}});
  const AB="ABCDEFGHIJKLMNOPRSTUVWY";for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!g[r][c])g[r][c]=AB[Math.floor(Math.random()*AB.length)];
  let sel=[];const found=new Set();
  el.innerHTML=`<p class="muted small">Chạm lần lượt các chữ cái của một từ (ngang hoặc dọc). Tìm ${Object.keys(pos).length} từ:</p><div class="wsw">${Object.keys(pos).map(w=>`<span class="wsi" data-w="${w}"><img src="${IMG[w.toLowerCase()]}" alt="">${"_ ".repeat(w.length)}</span>`).join("")}</div><div class="wsg" style="grid-template-columns:repeat(${N},1fr)">${g.flat().map((ch,i)=>`<button data-i="${i}">${ch}</button>`).join("")}</div><p class="res"></p>`;
  el.querySelectorAll(".wsg button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(b.classList.contains("f"))return;b.classList.toggle("s");sel=b.classList.contains("s")?[...sel,i]:sel.filter(x=>x!=i);
   for(const [w,p] of Object.entries(pos)){if(found.has(w))continue;if(p.length==sel.length&&p.every(x=>sel.includes(x))){found.add(w);p.forEach(x=>{const bb=el.querySelector(`.wsg [data-i="${x}"]`);bb.classList.remove("s");bb.classList.add("f")});sel=[];const it=el.querySelector(`.wsi[data-w="${w}"]`);it.classList.add("got");it.lastChild.textContent=" "+w.toLowerCase();say(w.toLowerCase());if(found.size==Object.keys(pos).length)el.querySelector(".res").innerHTML="🎉 Tìm hết rồi!"}}})},
 spell(el,words){const ws=shuffle(words.filter(w=>w.length<=10)).slice(0,6);let i=0,score=0;
  const show=()=>{if(i>=ws.length){el.innerHTML=`<p class="big">🍣 Xong! Em xếp đúng <b>${score}/${ws.length}</b> từ.</p>`;return}const w=ws[i];const tiles=shuffle(w.replace(/ /g,"").split(""),hash(w)+i);let cur="";
   el.innerHTML=`<div class="spell"><img src="${IMG[w]}" alt=""><button class="btn blue sm" data-say="${esc(w)}">🔊</button><div class="slot">${"_ ".repeat(w.replace(/ /g,"").length)}</div><div class="tiles">${tiles.map(t=>`<button class="tile">${t}</button>`).join("")}</div><button class="btn ghost sm" data-cl>↺</button> <span class="muted small">Từ ${i+1}/${ws.length}</span></div>`;
   const slot=el.querySelector(".slot");el.querySelectorAll(".tile").forEach(t=>t.onclick=()=>{if(t.disabled)return;t.disabled=true;cur+=t.textContent;slot.textContent=cur;if(cur.length==w.replace(/ /g,"").length){const g=cur==w.replace(/ /g,"");if(g){score++;say(w)}slot.innerHTML=g?`<span class="okc">✓ ${w}</span>`:`<span class="noc">✗</span> ${w}`;setTimeout(()=>{i++;show()},1200)}});
   el.querySelector("[data-cl]").onclick=()=>{cur="";slot.textContent="_ ".repeat(w.replace(/ /g,"").length);el.querySelectorAll(".tile").forEach(t=>t.disabled=false)}};show()},
 quiz(el,words){const ws=shuffle(words).slice(0,8);let i=0,score=0,t0=Date.now();
  const show=()=>{if(i>=ws.length){el.innerHTML=`<p class="big">⚡ Em đúng <b>${score}/${ws.length}</b> câu trong ${Math.round((Date.now()-t0)/1000)} giây!</p>`;return}const w=ws[i],opts=shuffle([w,...shuffle(words.filter(x=>x!=w)).slice(0,2)]);
   el.innerHTML=`<div class="quiz"><img src="${IMG[w]}" alt=""><div class="opts">${opts.map(o=>`<button>${esc(o)}</button>`).join("")}</div><span class="muted small">${i+1}/${ws.length}</span></div>`;
   el.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{const g=b.textContent==w;b.classList.add(g?"right":"wrong");if(g)score++;say(w);setTimeout(()=>{i++;show()},800)})};show()}
};

/* ---- Yourhomework (lộ trình xoắn ốc, 1 bài/ngày, không tính vào 30 phút) ---- */
function yhw(d){const O=(typeof ONTHI!="undefined"&&ONTHI[d.date])||null;if(O&&O.length)return {exam:O,t:O.map(x=>x[0]).join(" · "),u:O[0][1],unit:"Ôn thi học kì 1"};const L=(GSX[d.date]||[])[0];return L?{t:L[1],u:L[2],unit:L[0]}:null}

function paneYhw(d){const Y=yhw(d);if(Y.exam)return paneOnthi(d,Y);$("#pane-yhw").innerHTML=`<div class="card"><h2>🌐 Yourhomework hôm nay</h2><p class="muted">Bài của trường theo lộ trình Global Success 3 (${esc(Y.unit)}). Làm riêng, không tính vào 30 phút.</p>
 <div class="label"><b>${esc(Y.t)}</b><div class="row"><a class="btn blue" href="${Y.u}" target="_blank" rel="noopener" data-yl>▶ Mở bài Yourhomework</a></div></div>
 <label class="chk"><input type="checkbox" data-yh ${STATE.yhw?"checked":""}> Em đã làm xong bài Yourhomework</label></div>`;
 const yl=$("[data-yl]"),yh=$("[data-yh]");yh.onchange=()=>{if(yh.checked&&!STATE.yhOpen){yh.checked=false;alert("Em bấm nút xanh để mở bài Yourhomework trước nhé!");return}STATE.yhw=yh.checked;saveState()};yl.onclick=()=>{STATE.yhOpen=true;saveState()}}
function paneOnthi(d,Y){const n=Y.exam.length,op=STATE.yhOpenN||{};
 $("#pane-yhw").innerHTML=`<div class="card"><h2>🌐 Yourhomework · Ôn thi học kì 1</h2><p class="muted">Hôm nay em làm ${n==1?"1 đề":n+" đề"} kiểm tra cuối học kì 1 Tiếng Anh 3. Mỗi đề khoảng 10–15 phút, đã tính vào thời gian bài hôm nay.</p>
 ${Y.exam.map((x,i)=>`<div class="label"><b>Đề ${i+1}: ${esc(x[0])}</b> <span data-yo="${i}">${op[i]?"✓ đã mở":""}</span><div class="row"><a class="btn blue" href="${x[1]}" target="_blank" rel="noopener" data-yl="${i}">▶ Mở đề ${i+1}</a></div></div>`).join("")}
 <label class="chk"><input type="checkbox" data-yh ${STATE.yhw?"checked":""}> Em đã làm xong ${n==1?"đề ôn thi":"cả "+n+" đề ôn thi"}</label></div>`;
 const yh=$("[data-yh]");document.querySelectorAll("#pane-yhw [data-yl]").forEach(b=>b.onclick=()=>{const i=b.dataset.yl;STATE.yhOpenN=Object.assign({},STATE.yhOpenN,{[i]:1});if(Object.keys(STATE.yhOpenN).length>=n)STATE.yhOpen=true;saveState();const s=$(`#pane-yhw [data-yo="${i}"]`);if(s)s.textContent="✓ đã mở"});
 yh.onchange=()=>{const k=Object.keys(STATE.yhOpenN||{}).length;if(yh.checked&&k<n){yh.checked=false;alert(n==1?"Em bấm nút xanh để mở đề trước nhé!":"Em bấm nút xanh mở đủ "+n+" đề trước nhé! (em mới mở "+k+" đề)");return}STATE.yhw=yh.checked;saveState()}}
/* ---- Nộp bài ---- */
function collect(){const d=DAY;let s=0,t=0,miss=0;const wr=[];let n=0;
 const add=(q,ans,g,v)=>{n++;t++;if(g==null){miss++;return}if(g)s++;else wr.push({n,q:String(q).slice(0,90),a:String(v||"").slice(0,80),c:String(ans).slice(0,90)})};
 exItems(d).forEach(([it,k])=>{const st=STATE[k]||{};add(it.q||it.vi||it.s||it.w||(it.p||it.o||[]).join("/"),answerOf(it),grade1(it,st.v),st.v)});
 (d.listen||[]).forEach((L,si)=>listenAnswers(L).forEach((A,i)=>{const v=(STATE["l"+si+"_"+i]||{}).v;add("Nghe: "+A.q,A.show,v==null||v===""?null:(A.txt?ok(A.a,v):String(v)===A.a),v)}));
 if(d.read)d.read.qs.forEach((it,i)=>{const st=STATE["rq"+i]||{};add("Đọc: "+(it.q||it.s),answerOf(it),grade1(it,st.v),st.v)});
 if(d.write)d.write.items.forEach((it,i)=>{if(it.show=="full")return;const v=(STATE["w"+i]||{}).v;add("Viết câu "+i,it.model,v?ok(it.model,v):null,v)});
 return {s,t,miss,wr}}
function checklist(){const d=DAY,c=collect(),items=[];
 items.push(["ex","✏️ Bài tập + Nghe + Đọc + Viết",c.miss?"⬜":c.wr.length?"❌":"✅",c.miss?`còn ${c.miss} câu chưa làm`:`${c.s}/${c.t} câu đúng`]);
 if(d.read&&d.read.aloud)items.push(["read","📢 Đọc to",STATE.rec_read?"✅":"⬜",STATE.rec_read?"đã đọc":"chưa đọc to"]);
 items.push(["speak","🗣 Speaking Cambridge",STATE.rec_speak?"✅":"⬜",STATE.rec_speak?"đã nói":"chưa nói"]);
 if(!d.noProj)items.push(["speak:proj","🗣 Bài nói Project (thu âm)",STATE.rec_proj?"✅":"⬜",STATE.rec_proj?"đã luyện":"chưa luyện"]);if(d.shadow)items.push(["speak:shadow","🎧 Shadowing (thu âm)",STATE.rec_shadow?"✅":"⬜",STATE.rec_shadow?"đã luyện":"chưa luyện"]);if(d.shadowZalo)items.push(["speak:shadow","🎬 2 video gửi Zalo (bài nói + shadowing)",STATE.shadow?"✅":"⬜",STATE.shadow?"đã gửi":"chưa tick"]);
 if(d.zalo)items.push(["speak","📲 Gửi video Speaking lên Zalo",STATE.zalo?"✅":"⬜",STATE.zalo?"đã gửi":"chưa tick"]);
 if(d.write)items.push(["write","📝 Đoạn văn trong vở",STATE.vo?"✅":"⬜",STATE.vo?"đã viết":"chưa viết"]);
 if(d.book)items.push(["book","📒 Sách trang "+d.book.p,STATE.book?"✅":"⬜",STATE.book?"đã làm":"chưa làm"]);
 if(yhw(d)){const Y=yhw(d);items.push(["yhw",Y.exam?"🌐 Yourhomework · Ôn thi ("+Y.exam.length+" đề)":"🌐 Yourhomework",STATE.yhw?"✅":"⬜",STATE.yhw?"đã làm":"chưa làm"])}
 return {c,items}}
function paneSubmit(d){const Y=yhw(d);$("#pane-submit").innerHTML=`<div class="card"><h2>📤 Nộp bài</h2>
 
 <div id="cl"></div><div class="row"><button class="btn red big" id="sub">📤 Nộp bài cho cô</button></div><div id="subres"></div>
 ${window.__STUP?`<button class="btn ghost" data-up2>📸 Gửi thêm ảnh / video bài làm</button>`:""}</div>`;
 const u2=$("[data-up2]");if(u2)u2.onclick=()=>window.__STUP();
 let warned=false;$("#sub").onclick=()=>{const {c,items}=checklist();const todo=items.filter(x=>x[2]=="⬜");
  if(todo.length&&!warned){warned=true;$("#subres").innerHTML=`<p class="noc">Em còn thiếu: ${todo.map(x=>x[1]).join(", ")}. Bấm "Làm →" để làm tiếp, hoặc bấm Nộp bài lần nữa nếu vẫn muốn nộp.</p>`;return}
  const note=[STATE.zalo?"video Zalo ✓":"",STATE.yhw?"Yourhomework ✓":"",STATE.book?"sách ✓":"",STATE.vo?"vở ✓":""].filter(Boolean).join(" · ");
  let sent=false;if(window.__STSUBMIT){try{sent=window.__STSUBMIT(c.s,c.t,c.wr,note)}catch(e){}}
  STATE.submitted=Date.now();saveState();
  $("#subres").innerHTML=sent?`<p class="okc big">🎉 Đã nộp! Em đúng ${c.s}/${c.t} câu. Cô đã nhận được bài.</p>`:`<p class="big">✅ Em đúng ${c.s}/${c.t} câu.</p><p class="muted">Em mở bài từ Sổ tay của lớp thì điểm mới tự gửi cho cô nhé.</p>`;
  if(window.__STBACK&&sent)$("#subres").insertAdjacentHTML("beforeend",`<button class="btn ghost" onclick="window.__STBACK()">🏠 Về trang của em</button>`)};
 refreshSubmit()}
function refreshSubmit(){const el=$("#cl");if(!el)return;const {items}=checklist();el.innerHTML=`<table class="cl">${items.map(([tab,n,ic,info])=>`<tr><td>${ic}</td><td><b>${n}</b><br><span class="muted small">${info}</span></td><td>${ic=="✅"?"":`<button class="btn ghost sm" data-go="${tab}">Làm →</button>`}</td></tr>`).join("")}</table>`;
 el.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{const [t,m]=b.dataset.go.split(":");showTab(t);if(window.__goSpk)window.__goSpk(m||"cam")})}
function markTabs(){const d=DAY;const bad={ex:0,listen:0,read:0,write:0};
 exItems(d).forEach(([it,k])=>{if((STATE[k]||{}).ok===false)bad.ex++});(d.listen||[]).forEach((L,si)=>listenAnswers(L).forEach((A,i)=>{if((STATE["l"+si+"_"+i]||{}).ok===false)bad.listen++}));
 if(d.read)d.read.qs.forEach((it,i)=>{if((STATE["rq"+i]||{}).ok===false)bad.read++});if(d.write)d.write.items.forEach((it,i)=>{if((STATE["w"+i]||{}).ok===false)bad.write++});
 Object.entries(bad).forEach(([k,n])=>{const b=$(`#tabs [data-tab="${k}"] .bad`);if(b){b.hidden=!n;b.textContent="✗"+n}})}

/* ---- khởi động ---- */
function route(){const id=(location.hash.slice(1).split("~")[0]||"").split(".")[0];const d=BTD.find(x=>x.id==id);if(d)run(d);else home();window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
if(SLV<0)LEVEL.ngay().then(l=>{SLV=l||0},()=>{SLV=0}).then(()=>{if(window.__lvDraw)window.__lvDraw()});

/* ---- Worksheet kiểu đề trên trường (Exercise 1, 2, 3...) ---- */
function paneWS(d){const P=$("#pane-ex");let n=0;const all=[];
 P.innerHTML=`<div class="card ws"><h2>✏️ Exercises <small class="muted">${d.ws.reduce((a,e)=>a+e.items.length,0)} câu · làm hết rồi bấm Kiểm tra</small></h2>${d.rule?`<div class="rule">${d.rule}</div>`:""}${d.ws.map((e,j)=>{const box=e.items[0]&&e.items[0].box;const h=`<div class="wsx"><h3>Exercise ${j+1}. ${esc(e.h)}</h3><p class="wsvi">${esc(e.vi)}</p>${e.txt?`<div class="wstxt">${esc(e.txt)} ${sbtn(e.txt,"")}</div>`:""}${box?`<div class="wbox">${box.map(esc).join(" · ")}</div>`:""}<div class="exlist" data-j="${j}"></div></div>`;return h}).join("")}<div class="row"><button class="btn" data-chk>✅ Kiểm tra</button><span class="res"></span></div></div>`;
 d.ws.forEach((e,j)=>{const list=P.querySelector(`.exlist[data-j="${j}"]`);mountItems(list,e.items,"ws"+j+"_",n);n+=e.items.length;all.push([list,e.items,"ws"+j+"_"])});
 P.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>say(b.dataset.say));
 P.querySelector("[data-chk]").onclick=()=>{let s=0,t=0,miss=0;all.forEach(([l,it,p])=>{const r=checkBlock(l,it,p);s+=r.s;t+=r.t;miss+=r.miss});
  P.querySelector(".res").innerHTML=miss?`<span class="noc">Còn ${miss} câu chưa làm.</span>`:`<b>${s}/${t}</b> câu đúng ${s==t?"🎉":"· xem đáp án đỏ và sửa vào vở"}`;markTabs()}}
function exItems(d){if(!d.ws)return d.ex.map((it,i)=>[it,"ex"+i]);const r=[];d.ws.forEach((e,j)=>e.items.forEach((it,i)=>r.push([it,"ws"+j+"_"+i])));return r}

/* ===== Dự phòng thu âm lỗi: nút "Tải lên Drive" cạnh mọi chỗ thu âm (từ 9/12/2026) ===== */
(function(){
 const css=document.createElement("style");css.textContent=`.drvbtn{background:#fff;border:2px solid #2B79BD;color:#2B79BD}.drvtip{display:none;flex-basis:100%;background:#FFF3DA;border:2px dashed #E07A1F;border-radius:12px;padding:8px 10px;font-weight:700;font-size:15px;margin-top:6px}.drvtip.on{display:block}`;document.head.appendChild(css);
 const ERR=/chưa cho thu|chưa gửi|lỗi|không có tiếng|không thu|❌|trống|không đọc được|mạng/i;
 function keyOf(el){const b=el.closest("[data-rec]");return b?b.dataset.rec:(el.dataset.key||"speak")}
 function enhance(el){if(!el||el.dataset.drv)return;el.dataset.drv=1;
  const host=el.querySelector("[data-send]")?el.querySelector("[data-send]").parentElement:el;
  const b=document.createElement("button");b.type="button";b.className="btn drvbtn";b.textContent="📤 Tải lên Drive";
  const tip=document.createElement("div");tip.className="drvtip";
  tip.innerHTML="⚠️ Thu âm bị lỗi? Con dùng điện thoại <b>tự quay video</b> hoặc <b>tự thu âm</b> bài nói, rồi bấm <b>📤 Tải lên Drive</b> để gửi cô.";
  host.appendChild(b);el.appendChild(tip);
  b.onclick=()=>{if(window.__STUP){window.__STUP("rec",n=>{const k=keyOf(el);STATE["rec_"+k]=true;STATE["sent_"+k]=true;try{saveState()}catch(e){}const dn=el.querySelector("[data-done]");if(dn&&!dn.checked){dn.checked=true;dn.dispatchEvent(new Event("change"))}const st=el.querySelector("[data-st]");if(st)st.innerHTML="<b class='okc'>✅ Cô đã nhận file trên Drive.</b>";tip.classList.remove("on")})}
   else{tip.classList.add("on");tip.innerHTML="⚠️ Con mở bài này từ <b>Sổ tay</b> của con để tải file lên Drive. Nếu chưa được, con quay video và gửi vào nhóm Zalo của lớp nhé."}};
  const st=el.querySelector("[data-st]");if(st)new MutationObserver(()=>{if(ERR.test(st.textContent||""))tip.classList.add("on")}).observe(st,{childList:true,characterData:true,subtree:true});
 }
 const scan=()=>document.querySelectorAll(".recbar,.recbox,[data-rec]").forEach(enhance);
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
})();

/* ===== Lưu bài đang làm dở lên Google Sheet (mã chung: ../tiendo.js) ===== */
if(DAY&&window.TIENDO)TIENDO({
 p(){const d=DAY,it=checklist().items,R=window.__STREC?[d.read&&d.read.aloud?"read":"",d.zalo?"":"speak",d.noProj?"":"proj",d.shadow?"shadow":""].filter(Boolean):[];return {d:it.filter(x=>x[2]!="⬜").length,dn:it.length,r:R.filter(k=>STATE["sent_"+k]).length,rn:R.length,u:"mục"}},
 snap(){const g={};Object.keys(STATE).forEach(k=>{if(k!="submitted")g[k]=STATE[k]});return g},
 restore(g){const same=document.activeElement===document.body||!document.activeElement;let n=0;Object.keys(g||{}).forEach(k=>{if(STATE[k]==null||STATE[k]===false||(STATE[k].v==null&&g[k]&&g[k].v!=null)){STATE[k]=g[k];n++}});if(n){saveState();if(same&&!document.querySelector(".recbar.live"))run(DAY)}return n>0},
 skip(){return !!STATE.submitted}});
