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
 let hong=false;/* true: chưa đọc được Sheet và máy chưa từng nhớ level của em */
 const so=v=>{const m=String(v==null?'':v).match(/[12]/);return m?+m[0]:0};
 async function tra(s){const ctl=window.AbortController?new AbortController():null,t=setTimeout(()=>ctl&&ctl.abort(),8000);
  try{const r=await fetch(URL_+'&_='+Date.now(),{cache:'no-store',signal:ctl?ctl.signal:undefined});if(!r.ok)throw 0;
   const L=(await r.text()).split(/\r?\n/).map(x=>x.split('\t').map(y=>y.replace(/^"|"$/g,'').trim())),h=L[0].map(x=>x.normalize('NFC').toLowerCase()),a=h.indexOf('mã em'),b=h.indexOf('level');
   if(a<0||b<0)throw 0;const d=L.slice(1).find(x=>x[a]===s),lv=(d&&so(d[b]))||2;ls.set('lv_'+s,lv);hong=false;return lv}
  catch(e){const cu=so(ls.get('lv_'+s));hong=!cu;return cu||2}finally{clearTimeout(t)}}
 window.LEVEL={
  get(id){const s=sid();if(!s)return Promise.resolve(xem);const g=so(ls.get('lvd_'+id+'_'+s));return g?Promise.resolve(g):tra(s)},
  ngay(){const s=sid();return s?tra(s).then(l=>hong?0:l):Promise.resolve(0)},/* level đang ghi trong Sheet; 0 = cô xem bài, hoặc không đọc được */
  pick(d,lv){const r=d.L1?Object.assign({},d,lv===1?d.L1:{},{id:d.id,lv}):d;window.__LV=r.lv||0;return r},
  keep(d){const s=sid();if(d&&d.lv&&s)ls.set('lvd_'+d.id+'_'+s,d.lv)},
  bar(d){if(!d.lv)return '';if(sid())return `<span class="lvpill">Level ${d.lv}</span>`;
   return `<div class="lvsw">👩‍🏫 <b>Cô xem thử:</b> ${[1,2].map(n=>`<button type="button" class="btn sm ${n===d.lv?'':'ghost'}" onclick="LEVEL.xem(${n})">Level ${n}</button>`).join(' ')} <span class="small">Học sinh mở từ Sổ tay không thấy khung này.</span></div>`},
  xem(n){xem=n;ls.set('lv_xem',n);dispatchEvent(new Event('hashchange'))}
 };
})();
