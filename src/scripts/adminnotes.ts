// Admin-only notepad. Created in the browser ONLY on a device switched to admin view (?admin=1),
// so visitors never receive this code path as markup. Everything is stored in THIS browser's
// localStorage and is never sent to any server. Admin view is a display switch, not real security.
type Row = { id: string; label: string; email: string; pw: string; note: string };
type Store = { rows: Row[]; memo: string };
const KEY = 'boaz_notes_v1';
const POS = 'boaz_notes_pos';

function boot() {
  try { if (localStorage.getItem('boaz_admin') !== '1') return; } catch { return; }
  if (document.getElementById('bn-btn')) return;

  const load = (): Store => {
    try { const s = JSON.parse(localStorage.getItem(KEY) || ''); if (s && Array.isArray(s.rows)) return { rows: s.rows, memo: String(s.memo || '') }; } catch { /* fresh */ }
    return { rows: [], memo: '' };
  };
  let store = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* storage full/blocked */ } };
  const uid = () => Math.random().toString(36).slice(2, 10);

  const css = document.createElement('style');
  css.textContent = `
  #bn-btn{touch-action:none;user-select:none;-webkit-user-select:none;position:fixed;right:12px;bottom:70px;z-index:1090;width:46px;height:46px;border-radius:50%;border:1.5px solid rgba(217,186,114,.9);background:rgba(5,46,37,.94);color:#D9BA72;display:none;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35);padding:0}
  html.adm #bn-btn{display:flex} html.adm.pv #bn-btn, html.adm.pm #bn-btn{display:none}
  #bn-btn svg{width:22px;height:22px;pointer-events:none}
  #bn-panel{position:fixed;z-index:1095;right:12px;bottom:124px;width:min(440px,calc(100vw - 24px));max-height:calc(100vh - 150px);overflow:auto;background:#fffdf7;color:#1d2b25;border:2px solid #CBA44D;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.45);padding:12px 12px 14px;font:inherit;font-size:.95rem;display:none}
  #bn-panel.open{display:block} html.pv #bn-panel, html.pm #bn-panel{display:none}
  #bn-panel h2{margin:0 0 6px;font-size:1.1rem;color:#052E25}
  #bn-panel .warn{background:#fff3d6;border-left:4px solid #CBA44D;padding:8px 10px;border-radius:6px;font-size:.85rem;margin:0 0 10px;line-height:1.45}
  #bn-panel .row{border:1px solid #e0d9c4;border-radius:10px;padding:8px;margin:0 0 10px;display:grid;gap:6px;background:#fff}
  #bn-panel label{display:grid;gap:2px;font-size:.78rem;font-weight:700;color:#052E25}
  #bn-panel input,#bn-panel textarea{font:inherit;font-size:.95rem;padding:8px 10px;border:1px solid #cfc7ad;border-radius:8px;width:100%;box-sizing:border-box;background:#fff;color:#1d2b25;min-height:40px}
  #bn-panel textarea{min-height:64px;resize:vertical}
  #bn-panel .pwwrap{display:grid;grid-template-columns:1fr auto auto;gap:6px}
  #bn-panel button.sm{font:inherit;font-size:.85rem;font-weight:700;padding:6px 10px;border-radius:8px;border:1px solid #052E25;background:#fff;color:#052E25;cursor:pointer;min-height:40px}
  #bn-panel button.gold{background:#CBA44D;border-color:#CBA44D}
  #bn-panel button.red{color:#b3261e;border-color:#b3261e}
  #bn-panel .bar{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}
  #bn-panel .top{display:flex;justify-content:space-between;align-items:center;gap:8px}
  #bn-panel .saved{font-size:.78rem;color:#1b6b3a;min-height:1em}`;
  document.head.appendChild(css);

  const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> & { class?: string } = {}, ...kids: (Node | string)[]) => {
    const e = document.createElement(tag); const { class: c, ...rest } = props as Record<string, unknown>;
    if (c) e.className = String(c); Object.assign(e, rest); kids.forEach((k) => e.append(k)); return e;
  };

  const btn = mk('button', { id: 'bn-btn', type: 'button' });
  btn.setAttribute('aria-label', 'โน้ตแอดมิน (เห็นเฉพาะเครื่องนี้)');
  btn.setAttribute('translate', 'no'); btn.className = 'notranslate';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/></svg>';
  const panel = mk('div', { id: 'bn-panel' }); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'โน้ตแอดมิน'); panel.setAttribute('translate', 'no'); panel.classList.add('notranslate');
  document.body.append(btn, panel);

  // draggable button (remembers place); a tap without moving toggles the panel
  try { const p = JSON.parse(localStorage.getItem(POS) || ''); if (p && typeof p.x === 'number') { btn.style.left = Math.max(0, Math.min(innerWidth - 46, p.x)) + 'px'; btn.style.top = Math.max(0, Math.min(innerHeight - 46, p.y)) + 'px'; btn.style.right = 'auto'; btn.style.bottom = 'auto'; } } catch { /* default place */ }
  let sx = 0, sy = 0, ox = 0, oy = 0, moved = false, drag = false;
  btn.addEventListener('pointerdown', (e) => { drag = true; moved = false; sx = e.clientX; sy = e.clientY; const r = btn.getBoundingClientRect(); ox = r.left; oy = r.top; btn.setPointerCapture(e.pointerId); });
  btn.addEventListener('pointermove', (e) => {
    if (!drag) return; const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return; moved = true;
    btn.style.left = Math.max(0, Math.min(innerWidth - 46, ox + dx)) + 'px'; btn.style.top = Math.max(0, Math.min(innerHeight - 46, oy + dy)) + 'px'; btn.style.right = 'auto'; btn.style.bottom = 'auto';
  });
  btn.addEventListener('pointerup', () => {
    drag = false;
    if (moved) { const r = btn.getBoundingClientRect(); try { localStorage.setItem(POS, JSON.stringify({ x: r.left, y: r.top })); } catch { /* ignore */ } return; }
    panel.classList.toggle('open'); if (panel.classList.contains('open')) render();
  });

  const TEMPLATE = ['เจ้าของ', 'Seller1', 'Lessor1', 'Agent1', 'Staff1', 'Staff2', 'Buyer1 (ไม่ต้องสมัคร)', 'Renter1 (ไม่ต้องสมัคร)', 'Other1 (ไม่ต้องสมัคร)'];
  let savedTimer = 0; const savedEl = mk('div', { class: 'saved' });
  const flash = () => { savedEl.textContent = '✔ บันทึกในเครื่องนี้แล้ว'; clearTimeout(savedTimer); savedTimer = window.setTimeout(() => { savedEl.textContent = ''; }, 1500); };

  function render() {
    panel.textContent = '';
    const close = mk('button', { type: 'button', class: 'sm', textContent: 'ปิด' }); close.addEventListener('click', () => panel.classList.remove('open'));
    panel.append(mk('div', { class: 'top' }, mk('h2', { textContent: 'โน้ตแอดมิน' }), close));
    panel.append(mk('p', { class: 'warn', innerHTML: '' }));
    (panel.lastChild as HTMLElement).textContent = 'เก็บอยู่ในเบราว์เซอร์เครื่องนี้เท่านั้น ไม่ส่งขึ้นเซิร์ฟเวอร์ และไม่ซิงก์ข้ามเครื่อง · ใครใช้เครื่อง/เบราว์เซอร์นี้ได้จะเปิดอ่านได้ · ล้างข้อมูลเว็บแล้วโน้ตจะหาย · อย่าเก็บรหัสผ่านจริงของอีเมลหลัก/บัญชี Google/ธนาคาร ใช้เก็บรหัสบัญชีทดสอบและคำใบ้เท่านั้น';

    store.rows.forEach((r) => {
      const field = (lab: string, key: keyof Row, type = 'text') => {
        const i = mk('input', { type, value: r[key] }); i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'off'); i.spellcheck = false;
        i.addEventListener('input', () => { (r as Record<string, string>)[key] = i.value; save(); flash(); });
        return { wrap: mk('label', {}, lab, i), input: i };
      };
      const f1 = field('ชื่อ/บทบาท', 'label'); const f2 = field('อีเมล', 'email', 'email');
      const pwI = mk('input', { type: 'password', value: r.pw }); pwI.autocomplete = 'new-password'; pwI.spellcheck = false;
      pwI.addEventListener('input', () => { r.pw = pwI.value; save(); flash(); });
      const show = mk('button', { type: 'button', class: 'sm', textContent: 'แสดง' });
      show.addEventListener('click', () => { const on = pwI.type === 'password'; pwI.type = on ? 'text' : 'password'; show.textContent = on ? 'ซ่อน' : 'แสดง'; });
      const copy = mk('button', { type: 'button', class: 'sm', textContent: 'คัดลอก' });
      copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(r.pw); copy.textContent = 'แล้ว'; } catch { copy.textContent = 'ไม่ได้'; } window.setTimeout(() => { copy.textContent = 'คัดลอก'; }, 1200); });
      const pwLab = mk('label', {}, 'รหัสผ่าน (บัญชีทดสอบเท่านั้น)', mk('div', { class: 'pwwrap' }, pwI, show, copy));
      const noteI = mk('textarea', { value: r.note, placeholder: 'หมายเหตุ เช่น ยืนยันอีเมลแล้ว / ทดสอบระบบไหน' });
      noteI.addEventListener('input', () => { r.note = noteI.value; save(); flash(); });
      const del = mk('button', { type: 'button', class: 'sm red', textContent: 'ลบแถวนี้' });
      del.addEventListener('click', () => { if (confirm('ลบแถวนี้ใช่ไหม?')) { store.rows = store.rows.filter((x) => x.id !== r.id); save(); render(); } });
      panel.append(mk('div', { class: 'row' }, f1.wrap, f2.wrap, pwLab, mk('label', {}, 'หมายเหตุ', noteI), del));
    });

    const add = mk('button', { type: 'button', class: 'sm gold', textContent: '+ เพิ่มแถว' });
    add.addEventListener('click', () => { store.rows.push({ id: uid(), label: '', email: '', pw: '', note: '' }); save(); render(); });
    const tpl = mk('button', { type: 'button', class: 'sm', textContent: 'เพิ่มชุดบัญชีทดสอบ' });
    tpl.addEventListener('click', () => { TEMPLATE.forEach((t) => { if (!store.rows.some((x) => x.label === t)) store.rows.push({ id: uid(), label: t, email: '', pw: '', note: '' }); }); save(); render(); });
    const wipe = mk('button', { type: 'button', class: 'sm red', textContent: 'ล้างโน้ตทั้งหมด' });
    wipe.addEventListener('click', () => { if (confirm('ล้างโน้ตทั้งหมดในเครื่องนี้? กู้คืนไม่ได้')) { store = { rows: [], memo: '' }; save(); render(); } });
    panel.append(mk('div', { class: 'bar' }, add, tpl));

    const memo = mk('textarea', { value: store.memo, placeholder: 'โน้ตทั่วไป เช่น งานที่ต้องจำ ลิงก์ ความคิด' });
    memo.addEventListener('input', () => { store.memo = memo.value; save(); flash(); });
    panel.append(mk('label', {}, 'โน้ตทั่วไป', memo), savedEl, mk('div', { class: 'bar' }, wipe));
  }
}
boot();
