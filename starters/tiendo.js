/* ===== TIẾN ĐỘ BÀI ĐANG LÀM DỞ, DÙNG CHUNG CHO MỌI TRANG STARTERS =====
   Trang bài gọi: TIENDO({p, snap, restore, skip})
     p()        → {d, dn, r, rn, u}: đã xong d/dn (u = 'mục' hoặc 'câu'), đã gửi r/rn bản thu âm
     snap()     → phần bài đang làm (JSON) để lưu lên Google Sheet
     restore(g) → điền phần còn thiếu khi em mở bằng máy khác; trả về true nếu có điền thêm
     skip()     → true khi em đã nộp bài (không gửi nữa)
   Dòng gửi về cùng kiểu với trang Phonics (sự kiện 'rq', q:'pg'), Sổ tay đọc chung một cách.
   Sửa ở đây là mọi trang Starters cùng được sửa. */
(function(){
 const PUB='https://docs.google.com/spreadsheets/d/e/2PACX-1vRRKSPnptmEjmCpCsWo4_a6IUYsMaE3BcdbQS-JgKzNhNzBGwVPUl7ha6ataYe_w5iSPNVuF1ig7YQl/pub?gid=1274223192&single=true&output=tsv';
 function ctx(){const m=location.hash.match(/~X([A-Za-z0-9_-]+)$/);if(!m)return null;try{let b=m[1].replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';return JSON.parse(decodeURIComponent(escape(atob(b))))}catch(e){return null}}
 window.TIENDO=function(o){const C=ctx();if(!C||!C.s||!C.k)return;let last='';
  const E=C.e||{em:"entry.1239932169",lop:"entry.108498346",bai:"entry.248420999",sk:"entry.1344067569",diem:"entry.1428815459",ma:"entry.501870659"},U=C.u||"https://docs.google.com/forms/d/e/1FAIpQLScPXyN9oA2Jm8N2rV4zb97ED7kehslmYPvF-FxiLcgNvnVPjg/formResponse";
  function push(){try{if(o.skip&&o.skip())return;const p=o.p();if(!p||!(p.dn>0)||!(p.d||p.r))return;let g=null;try{g=o.snap?o.snap():null}catch(e){}
    if(g&&JSON.stringify(g).length>12000)g=null;const t=JSON.stringify([p,g]);if(t===last)return;last=t;
    const f=new URLSearchParams();f.set(E.em,C.n||'');f.set(E.lop,String(C.g||''));f.set(E.bai,C.t||'');f.set(E.sk,'rq');f.set(E.diem,'');
    f.set(E.ma,JSON.stringify(Object.assign({sid:C.s,aid:C.a||'',i:0,q:'pg',t:Date.now(),k:C.k,p},g?{g}:{})));
    fetch(U,{method:'POST',mode:'no-cors',body:f,keepalive:true}).catch(()=>{})}catch(e){}}
  async function pull(){try{if(!o.restore)return;const t=await fetch(PUB+'&_='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'');let best=null;
    t.split(/\r?\n/).forEach(l=>{if(l.indexOf('\trq\t')<0||l.indexOf(C.s)<0||l.indexOf('pg')<0)return;let m=l.split('\t').find(x=>/^\s*"?\{/.test(x));if(!m)return;m=m.trim();if(/^".*"$/.test(m))m=m.slice(1,-1).replace(/""/g,'"');
      let j;try{j=JSON.parse(m)}catch(e){return}if(j.sid===C.s&&j.k===C.k&&j.q==='pg'&&j.g&&!(best&&best.t>=j.t))best=j});
    if(best)o.restore(best.g)}catch(e){}}
  pull().then(push);setInterval(push,60000);document.addEventListener('visibilitychange',()=>{if(document.hidden)push()});window.addEventListener('pagehide',push);window.__TDPUSH=push}
})();
