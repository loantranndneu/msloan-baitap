#!/usr/bin/env node
/* =====================================================================
   BỘ KIỂM TRA TỰ ĐỘNG – bài tập về nhà của cô Loan
   Chạy:  node kiem-tra/kiem-tra.js            (tất cả)
          node kiem-tra/kiem-tra.js phonics    (chỉ Phonics)
          node kiem-tra/kiem-tra.js starters   (chỉ Starters)
          node kiem-tra/kiem-tra.js baigiang   (chỉ trang bài giảng)
   Cần:   Node 18+ và Playwright (npm i -g playwright && npx playwright install chromium)

   - Tự tìm mọi nhóm bài: phonics/(nhóm)/index.html, starters/(unit)/index.html, baigiang(-lớp)/index.html
   - Bài giảng: mỗi bài (tự đếm trong LESSONS): trang giáo viên chuyển hết mọi slide không lỗi, trang bài tập #hs mở được
   - Tự đếm số tuần / ngày / mức trong dữ liệu bài (không ghi cứng số bài)
   - Phonics: mỗi bài, mỗi mức: thu âm → Gửi cô (ngày nộp qua Zalo: bấm ✅) → mở quiz → NỘP BÀI → phải có sự kiện 'submit'
   - Starters (kiểu Unit 4): mỗi ngày: mở được, không lỗi, nộp được
   - Starters (kiểu Unit 3, bài nhúng): mỗi bài mở được, không lỗi
   - Thu âm: có tiếng / không tiếng / giả iPad (Safari)
   - Không đếm được bài nào ở một nhóm  → LỖI (không coi là đạt)
   Kết quả: in bảng ĐẠT/LỖI; có lỗi thì thoát mã 1 (KHÔNG được đẩy lên).
   ===================================================================== */
const fs = require('fs'), path = require('path'), cp = require('child_process');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { try { ({ chromium } = require(cp.execSync('npm root -g').toString().trim() + '/playwright')); }
  catch (e2) { console.error('Thiếu Playwright: npm i -g playwright && npx playwright install chromium'); process.exit(2); } }

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://loantranndneu.github.io/msloan-baitap/';
const ONLY = (process.argv[2] || '').toLowerCase();
const results = []; // {nhom, bai, ok, ghiChu}
const add = (nhom, bai, ok, ghiChu) => { results.push({ nhom, bai, ok, ghiChu }); process.stdout.write(ok ? '.' : 'x'); };
const b64 = o => Buffer.from(encodeURIComponent(JSON.stringify(o)).replace(/%([0-9A-F]{2})/g, (m, h) => String.fromCharCode(parseInt(h, 16))), 'binary').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const UP = { url: 'https://script.google.com/macros/s/x/exec', secret: 's', max: 30 };
const TYPES = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.mp4': 'video/mp4', '.wav': 'audio/wav' };

async function newCtx(browser, opt = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 900 }, permissions: ['microphone'] }, opt));
  await ctx.route('**/*', r => {
    const u = r.request().url();
    if (/formResponse/.test(u)) return r.fulfill({ status: 200, body: 'ok' });
    if (/script\.google\.com/.test(u)) return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"url":"https://drive.google.com/x"}', headers: { 'access-control-allow-origin': '*' } });
    if (u.startsWith(SITE)) {
      let p = decodeURIComponent(u.slice(SITE.length).split(/[?#]/)[0]) || 'index.html';
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p);
      if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[path.extname(f).toLowerCase()] });
      return r.fulfill({ status: 404, body: '' });
    }
    return r.fulfill({ status: 200, body: '', headers: { 'access-control-allow-origin': '*' } });
  });
  return ctx;
}
function watch(page) {
  const st = { errs: [], ev: [] };
  page.on('pageerror', e => st.errs.push(e.message));
  page.on('dialog', d => d.dismiss().catch(() => {}));
  page.on('request', q => { if (/formResponse/.test(q.url())) { const p = new URLSearchParams(q.postData() || ''); const ev = [...p.values()].find(v => /^(open|submit|file|score|prog|plan|rq|dat)$/.test(v)); if (ev) st.ev.push(ev); } });
  return st;
}

/* ---------------- PHONICS ---------------- */
async function testPhonics(browser) {
  const groups = fs.readdirSync(path.join(ROOT, 'phonics')).filter(g => fs.existsSync(path.join(ROOT, 'phonics', g, 'index.html')));
  if (!groups.length) add('Phonics', '(không có nhóm bài)', false, 'không tìm thấy phonics/*/index.html');
  for (const g of groups) {
    const src = fs.readFileSync(path.join(ROOT, 'phonics', g, 'index.html'), 'utf8');
    const m = src.match(/location\.hash\.match\(\/\^#hw-([a-z0-9]+)-w/);
    if (!m) { add('Phonics ' + g, '(cấu trúc)', false, 'không tìm thấy mẫu link #hw-…-w…d…'); continue; }
    const pre = m[1];
    const ctx = await newCtx(browser);
    // đọc dữ liệu: số tuần, số ngày, có Mức 1 không
    const p0 = await ctx.newPage(); await p0.goto(SITE + 'phonics/' + g + '/'); await p0.waitForTimeout(1200);
    const shape = await p0.evaluate(() => { try { const f = a => Array.isArray(a) ? a.map(w => Array.isArray(w) ? w.length : 0) : null; return { W: f(D.W), L1: D.L1 ? f(D.L1) : null }; } catch (e) { return null } });
    await p0.close();
    if (!shape || !shape.W || !shape.W.length || !shape.W.some(n => n > 0)) { add('Phonics ' + g, '(dữ liệu)', false, 'không đếm được bài nào trong D.W'); await ctx.close(); continue; }
    const levels = shape.L1 ? [[2, 'Mức 1', shape.L1], [4, 'Mức 2', shape.W]] : [[4, 'Mức 2', shape.W]];
    for (const [grade, lv, weeks] of levels) for (let w = 0; w < weeks.length; w++) for (let d = 0; d < weeks[w]; d++) {
      const name = `${lv} · Tuần ${w + 1} · Ngày ${d + 1}`;
      const page = await ctx.newPage(); const st = watch(page);
      const C = { n: 'Kiểm tra', g: grade, s: 'kt' + grade, k: 'c:KT', a: `KT-${g}-${grade}-${w}-${d}`, t: 'Kiểm tra', w: String(w + 1), d: 'Thứ ' + (d + 2), y: 'Bài chung', up: true };
      try {
        await page.goto(`${SITE}phonics/${g}/#hw-${pre}-w${w + 1}d${d + 1}~X${b64(C)}`); await page.waitForTimeout(1500);
        const opened = await page.evaluate(([w, d]) => { const c = document.querySelector('.crumb'); return c ? c.textContent : ''; }, [w, d]);
        if (!new RegExp('Tuần ' + (w + 1)).test(opened)) throw new Error('mở nhầm bài (' + opened.slice(0, 60) + ')');
        const n = await page.evaluate(() => document.querySelectorAll('[data-tab]').length);
        if (n < 2) throw new Error('không có mục nào');
        for (let i = 0; i < n - 1; i++) {
          await page.click(`[data-tab="${i}"]`); await page.waitForTimeout(200);
          const rec = await page.$(`[data-sec="${i}"] [data-rec]`);
          if (rec) { await rec.click(); await page.waitForTimeout(600); await rec.click(); await page.waitForTimeout(600); const s = await page.$(`[data-sec="${i}"] [data-send]`); if (s) { await s.click(); await page.waitForTimeout(800); } }
          const z = await page.$(`[data-sec="${i}"] [data-zalo]`); if (z) { await z.click(); await page.waitForTimeout(300); }
          const l = await page.$(`[data-sec="${i}"] [data-l], [data-sec="${i}"] a.yh`);
          if (l) { const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 1500 }).catch(() => null), l.click().catch(() => {})]); if (pop) await pop.close(); await page.bringToFront(); }
        }
        await page.click(`[data-tab="${n - 1}"]`); await page.waitForTimeout(300);
        await page.click('[data-submit]'); await page.waitForTimeout(1200);
        // còn thiếu bản thu âm: trang nhắc 1 lần, bấm lần nữa thì nộp được
        if (!st.ev.includes('submit')) { await page.click('[data-submit]'); await page.waitForTimeout(1200); }
        const miss = await page.evaluate(() => { const w = document.querySelector('[data-warn]'); return w && w.offsetParent ? w.innerText.trim() : ''; });
        if (!st.ev.includes('submit')) throw new Error('bấm NỘP BÀI nhưng cô không nhận được bài' + (miss ? ' – ' + miss.slice(0, 80) : ''));
        if (st.errs.length) throw new Error('lỗi trang: ' + st.errs[0].slice(0, 100));
        add('Phonics ' + g, name, true, '');
      } catch (e) { add('Phonics ' + g, name, false, e.message); }
      await page.close();
    }
    // lưu tiến độ lên Sheet + lấy lại khi bộ nhớ bị xoá (mở trong Zalo)
    try {
      const rows = []; const c2 = await newCtx(browser);
      await c2.route(/formResponse/, r => { const p = new URLSearchParams(r.request().postData() || ''); const v = [...p.values()]; rows.push(['t', 'KT', '4', 'b', v.find(x => /^(rq|submit|file|open)$/.test(x)) || '', '', v.find(x => /^\{/.test(x)) || ''].join('\t')); r.fulfill({ status: 200, body: 'ok' }); });
      await c2.route(/output=tsv/, r => r.fulfill({ status: 200, body: rows.join('\n'), headers: { 'access-control-allow-origin': '*' } }));
      const pg = await c2.newPage(); const C = { n: 'Kiểm tra', g: 4, s: 'ktzalo', k: 'c:KT', a: 'KT-ZALO-' + g, t: 'KT', w: '1', d: 'Thứ 2', y: 'Bài chung', up: true };
      const URL = `${SITE}phonics/${g}/#hw-${pre}-w1d1~X${b64(C)}`;
      await pg.goto(URL); await pg.waitForTimeout(1500);
      const i = await pg.evaluate(() => { const r = document.querySelector('[data-sec] [data-rec]'); return r ? +r.closest('[data-sec]').dataset.sec : -1; });
      if (i < 0) throw new Error('không có mục thu âm ở bài đầu');
      await pg.click(`[data-tab="${i}"]`); const rec = await pg.$(`[data-sec="${i}"] [data-rec]`); await rec.click(); await pg.waitForTimeout(600); await rec.click(); await pg.waitForTimeout(600); await (await pg.$(`[data-sec="${i}"] [data-send]`)).click(); await pg.waitForTimeout(900);
      const miss = async () => { const n = await pg.evaluate(() => document.querySelectorAll('[data-tab]').length); await pg.click(`[data-tab="${n - 1}"]`); await pg.waitForTimeout(300); return pg.evaluate(() => ((document.querySelector('[data-cklist]') || {}).innerText || '').split('chưa gửi thu âm').length - 1); };
      const m1 = await miss(); const bar = () => pg.evaluate(() => ((document.querySelector('[data-recbar]') || {}).innerText || '').split('\n')[0]); await pg.waitForTimeout(700); const b1 = await bar();
      await pg.evaluate(() => localStorage.clear()); await pg.goto('about:blank'); await pg.goto(URL); await pg.waitForTimeout(3500);
      const m2 = await miss(); await pg.waitForTimeout(700); const b2 = await bar(); const ok = m2 === m1 && b1 === b2 && /thu âm/.test(b1);
      add('Phonics ' + g, 'Mở lại sau khi mất bộ nhớ (Zalo)', ok, ok ? '' : 'không lấy lại được phần đã gửi thu âm');
      await c2.close();
    } catch (e) { add('Phonics ' + g, 'Mở lại sau khi mất bộ nhớ (Zalo)', false, e.message); }
    await ctx.close();
  }
}

/* ---------------- STARTERS ---------------- */
async function testStarters(browser) {
  const units = fs.readdirSync(path.join(ROOT, 'starters')).filter(u => fs.existsSync(path.join(ROOT, 'starters', u, 'index.html')));
  if (!units.length) add('Starters', '(không có bài)', false, 'không tìm thấy starters/*/index.html');
  for (const u of units) {
    const dir = path.join(ROOT, 'starters', u), src = fs.readdirSync(dir).filter(f => /\.(html|js)$/.test(f)).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
    const num = (u.match(/\d+/) || [''])[0];
    let ids = [], kind = '';
    if (fs.existsSync(path.join(dir, 'data.js'))) { kind = 'ngay'; const dsrc = fs.readFileSync(path.join(dir, 'data.js'), 'utf8'), own = [...dsrc.matchAll(/\bid:\s*"(hw-[a-z0-9]+-w\d+d\d+)"/g)].map(m => m[1]); /* bài có mã riêng (ví dụ hw-xmas-w1d1) thì lấy đúng mã trong data.js */ ids = own.length && !num ? [...new Set(own)] : [...new Set((dsrc.match(/\bw\d+d\d+\b/g) || []))].map(x => `hw-u${num}-${x}`); }
    else { kind = 'nhung'; ids = [...new Set(src.match(/hw-w\d+-[a-z]\d+/g) || [])]; }
    if (!ids.length) { add('Starters ' + u, '(dữ liệu)', false, 'không đếm được bài nào'); continue; }
    const ctx = await newCtx(browser);
    for (const id of ids) {
      const page = await ctx.newPage(); const st = watch(page);
      const C = { n: 'Kiểm tra', g: 6, s: 'kts', k: 'c:KT' + id, a: 'KT-' + id, t: 'Kiểm tra', w: '1', d: 'Thứ 2', y: 'Bài chung', up: UP };
      try {
        await page.goto(`${SITE}starters/${u}/#${id}~X${b64(C)}`); await page.waitForTimeout(1500);
        const txt = await page.evaluate(() => document.body.innerText.length);
        if (txt < 200) throw new Error('trang trống');
        if (kind === 'ngay') {
          await page.evaluate(() => { const b = [...document.querySelectorAll('button,a')].find(x => /Nộp bài$/.test(x.textContent.trim())); b && b.click(); }); await page.waitForTimeout(300);
          const sub = await page.$('#sub'); if (!sub) throw new Error('không thấy nút Nộp bài');
          await sub.click(); await page.waitForTimeout(300); await sub.click(); await page.waitForTimeout(1200);
          if (!st.ev.includes('submit')) throw new Error('bấm Nộp bài nhưng cô không nhận được bài');
        }
        if (st.errs.length) throw new Error('lỗi trang: ' + st.errs[0].slice(0, 100));
        add('Starters ' + u, id + (kind === 'nhung' ? ' (mở được)' : ''), true, '');
      } catch (e) { add('Starters ' + u, id, false, e.message); }
      await page.close();
    }
    await ctx.close();
  }
}

/* ---------------- THU ÂM ---------------- */
async function testMic() {
  const silentWav = path.join(require('os').tmpdir(), 'kt-silent.wav');
  { const sr = 16000, n = sr * 8, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); fs.writeFileSync(silentWav, b); }
  const IPAD = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
  const phon = fs.readdirSync(path.join(ROOT, 'phonics')).find(g => fs.existsSync(path.join(ROOT, 'phonics', g, 'index.html')));
  const pre = phon && (fs.readFileSync(path.join(ROOT, 'phonics', phon, 'index.html'), 'utf8').match(/#hw-([a-z0-9]+)-w/) || [])[1];
  for (const [name, args, opt, expect] of [
    ['Có tiếng (máy tính)', [], {}, 'send'],
    ['Không có tiếng (máy tính)', ['--use-file-for-fake-audio-capture=' + silentWav], {}, 'block'],
    ['iPad / Safari', [], { userAgent: IPAD, viewport: { width: 1024, height: 1366 } }, 'send'],
  ]) {
    const br = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', ...args] });
    try {
      const ctx = await newCtx(br, opt); const page = await ctx.newPage(); const st = watch(page);
      const C = { n: 'Kiểm tra', g: 4, s: 'ktmic', k: 'c:KT', a: 'KT-MIC', t: 'KT', w: '1', d: 'Thứ 2', y: 'Bài chung', up: true };
      await page.goto(`${SITE}phonics/${phon}/#hw-${pre}-w1d1~X${b64(C)}`); await page.waitForTimeout(1500);
      const i = await page.evaluate(() => { const r = document.querySelector('[data-sec] [data-rec]'); return r ? +r.closest('[data-sec]').dataset.sec : -1; });
      await page.click(`[data-tab="${i}"]`); const rec = await page.$(`[data-sec="${i}"] [data-rec]`);
      await rec.click(); await page.waitForTimeout(expect === 'block' ? 5000 : 2000); await rec.click(); await page.waitForTimeout(900);
      const sendVisible = await page.evaluate(i => { const s = document.querySelector(`[data-sec="${i}"] [data-send]`); return !!(s && s.offsetParent); }, i);
      const ok = expect === 'send' ? sendVisible : !sendVisible;
      add('Thu âm', name, ok && !st.errs.length, !ok ? (expect === 'send' ? 'không hiện nút Gửi cô sau khi thu' : 'bản thu không tiếng vẫn cho gửi') : (st.errs[0] || ''));
    } catch (e) { add('Thu âm', name, false, e.message); }
    await br.close();
  }
}

/* ---------------- BÀI GIẢNG (trang trình chiếu trên lớp) ---------------- */
async function testBaigiang(browser) {
  const dirs = fs.readdirSync(ROOT).filter(d => /^baigiang/.test(d) && fs.existsSync(path.join(ROOT, d, 'index.html')));
  if (!dirs.length) { add('Bài giảng', '(không có trang)', false, 'không tìm thấy baigiang*/index.html'); return; }
  for (const d of dirs) {
    const src = fs.readFileSync(path.join(ROOT, d, 'index.html'), 'utf8');
    const ls = [...src.matchAll(/\n\s*(\d+):\{title:'/g)].map(m => +m[1]);
    if (!ls.length) { add('Bài giảng', d, false, 'không đếm được bài nào trong LESSONS'); continue; }
    const ctx = await newCtx(browser, { viewport: { width: 1600, height: 1000 } });
    for (const n of ls) {
      const page = await ctx.newPage(), st = watch(page);
      try {
        await page.goto(`${SITE}${d}/#gv${n}`); await page.waitForTimeout(1500);
        const info = (await page.textContent('#info').catch(() => '')) || '';
        const m = info.match(/(\d+)\s*\/\s*(\d+)/);
        if (!m) { add('Bài giảng', `${d} · Bài ${n}`, false, 'không mở được trang giáo viên'); await page.close(); continue; }
        const total = +m[2];
        for (let i = 1; i < total; i++) { await page.click('#next'); await page.waitForTimeout(120); }
        const end = ((await page.textContent('#info')) || '').match(/(\d+)\s*\/\s*(\d+)/);
        const okNav = end && +end[1] === total;
        const p2 = await ctx.newPage(), st2 = watch(p2);
        await p2.goto(`${SITE}${d}/#hs${n}`); await p2.waitForTimeout(1200);
        const hsOk = await p2.evaluate(() => document.body.innerText.trim().length > 20);
        await p2.close();
        const errs = st.errs.concat(st2.errs);
        add('Bài giảng', `${d} · Bài ${n} (${total} slide)`, okNav && hsOk && !errs.length,
          !okNav ? 'không chuyển hết được các slide' : !hsOk ? 'trang bài tập (#hs) trống' : (errs[0] || ''));
      } catch (e) { add('Bài giảng', `${d} · Bài ${n}`, false, e.message); }
      await page.close();
    }
    await ctx.close();
  }
}

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  if (!ONLY || ONLY === 'phonics') await testPhonics(browser);
  if (!ONLY || ONLY === 'starters') await testStarters(browser);
  if (!ONLY || ONLY === 'baigiang') await testBaigiang(browser);
  await browser.close();
  if (!ONLY || ONLY === 'thuam' || ONLY === 'phonics') await testMic();
  const bad = results.filter(r => !r.ok), by = {};
  results.forEach(r => { by[r.nhom] = by[r.nhom] || [0, 0]; by[r.nhom][r.ok ? 0 : 1]++; });
  console.log('\n\n===== KẾT QUẢ KIỂM TRA (' + Math.round((Date.now() - t0) / 1000) + ' giây) =====');
  Object.entries(by).forEach(([k, [a, b]]) => console.log(`${b ? '❌' : '✅'} ${k}: ${a} đạt${b ? ', ' + b + ' LỖI' : ''}`));
  if (bad.length) { console.log('\nCác bài LỖI:'); bad.forEach(r => console.log(` ❌ ${r.nhom} · ${r.bai}: ${r.ghiChu}`)); console.log('\n⛔ CÓ LỖI – KHÔNG ĐƯỢC ĐẨY LÊN. Sửa hết rồi chạy lại.'); process.exit(1); }
  console.log('\n✅ TẤT CẢ ĐẠT – có thể đẩy lên (nhớ hỏi cô trước).');
})().catch(e => { console.error('Bộ kiểm tra bị lỗi:', e); process.exit(1); });
