/* ===== LEVEL CỦA TỪNG EM, DÙNG CHUNG CHO MỌI TRANG STARTERS =====
   Cô ghi level ở Google Sheet, tab "Học sinh": Mã em | Tên | Lớp | Level (1 hoặc 2).
   - Trang tra mã em (Sổ tay gửi kèm trong link) để biết level. Ô Level trống, hoặc em chưa có dòng: Level 2.
   - Bài em đã bắt đầu làm thì giữ nguyên level đó; đổi level trong Sheet áp dụng cho bài mở sau.
   - Mở không qua Sổ tay (cô xem bài): có nút đổi Level 1 / Level 2.
   Trong data.js: mỗi ngày là bài Level 2; phần khác của Level 1 đặt trong L1:{...}. Phần nào không ghi trong L1 thì 2 level dùng chung. */
(function(){
 const URL_='https://docs.google.com/spreadsheets/d/e/2PACX-1vRRKSPnptmEjmCpCsWo4_a6IUYsMaE3BcdbQS-JgKzNhNzBGwVPUl7ha6ataYe_w5iSPNVuF1ig7YQl/pub?gid=1320085800&single=true&output=tsv';
 const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 const sid=()=>(window.__STCTX&&window.__STCTX.sid)||'';let xem=+ls.get('lv_xem')||2;
 const so=v=>{const m=String(v==null?'':v).match(/[12]/);return m?+m[0]:0};
 /* Google có lúc trả lời chậm: gọi 2 đường cùng lúc (bản Google nhớ sẵn và bản mới nhất), đường nào về trước dùng trước */
 async function doc(s,moi){const ctl=window.AbortController?new AbortController():null,t=setTimeout(()=>ctl&&ctl.abort(),30000);
  try{const r=await fetch(URL_+(moi?'&_='+Date.now():''),{cache:'no-store',signal:ctl?ctl.signal:undefined});if(!r.ok)throw 0;
   const L=(await r.text()).split(/\r?\n/).map(x=>x.split('\t').map(y=>y.replace(/^"|"$/g,'').trim())),h=L[0].map(x=>x.normalize('NFC').toLowerCase()),a=h.indexOf('mã em'),b=h.indexOf('level');
   if(a<0||b<0)throw 0;const d=L.slice(1).find(x=>x[a]===s);return (d&&so(d[b]))||2}finally{clearTimeout(t)}}
 /* cb(level) mỗi khi biết level: máy đã nhớ thì gọi ngay, rồi gọi lại khi Sheet về. Sau 15 giây chưa biết thì cb(0) và vẫn thử tiếp */
 function theo(cb){const s=sid();if(!s)return cb(0);let biet=so(ls.get('lv_'+s)),moiVe=false,lan=0;if(biet)cb(biet);
  const nhan=(l,moi)=>{if(moiVe&&!moi)return;if(moi)moiVe=true;ls.set('lv_'+s,l);if(l!==biet){biet=l;cb(l)}};
  const thu=()=>{lan++;Promise.all([false,true].map(m=>doc(s,m).then(l=>{nhan(l,m);return 1},()=>0))).then(k=>{if(!k[0]&&!k[1]&&lan<6)setTimeout(thu,3000*lan)})};thu();
  setTimeout(()=>{if(!biet)cb(0)},15000)}
 function tra(s){return new Promise(res=>{let xong=false;theo(l=>{if(!xong){xong=true;res(l||2)}})})}
 window.LEVEL={
  get(id){const s=sid();if(!s)return Promise.resolve(xem);const g=so(ls.get('lvd_'+id+'_'+s));return g?Promise.resolve(g):tra(s)},
  theo,
  pick(d,lv){const r=d.L1?Object.assign({},d,lv===1?d.L1:{},{id:d.id,lv}):d;window.__LV=r.lv||0;return r},
  keep(d){const s=sid();if(d&&d.lv&&s)ls.set('lvd_'+d.id+'_'+s,d.lv)},
  bar(d){if(!d.lv)return '';if(sid())return `<span class="lvpill">Level ${d.lv}</span>`;
   return `<div class="lvsw">👩‍🏫 <b>Cô xem thử:</b> ${[1,2].map(n=>`<button type="button" class="btn sm ${n===d.lv?'':'ghost'}" onclick="LEVEL.xem(${n})">Level ${n}</button>`).join(' ')} <span class="small">Học sinh mở từ Sổ tay không thấy khung này.</span></div>`},
  xem(n){xem=n;ls.set('lv_xem',n);dispatchEvent(new Event('hashchange'))}
 };
})();
