// Request form (buy / rent / general contact). Saves through the backend layer; shows "saved" only after the server confirmed.
import { backend, BackendAuthError, type LeadType } from '../lib/backend';

const t = (window as unknown as { __lfText?: { sending: string; submit: string } }).__lfText ?? { sending: '…', submit: '' };

function init(root: HTMLElement) {
  const form = root.querySelector('form') as HTMLFormElement;
  const msg = root.querySelector('.lf-msg') as HTMLElement;
  const done = root.querySelector('.lf-done') as HTMLElement;
  const btn = form.querySelector('button[type=submit]') as HTMLButtonElement;
  const err = JSON.parse(root.dataset.err ?? '{}') as Record<string, string>;
  const kind = root.dataset.kind as 'buy' | 'rent' | 'other';
  const val = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '').trim();
  const checked = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.checked === true;
  let user: { uid: string; email: string; emailVerified: boolean } | null = null;
  let userReady = false;
  try { if (localStorage.getItem('boaz_signed') === '1') backend.auth.onChange((u) => { user = u ? { uid: u.uid, email: u.email, emailVerified: u.emailVerified } : null; userReady = true; }); } catch { /* ignore */ }

  const show = (m: string) => { msg.textContent = m; msg.hidden = !m; if (m) msg.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const label = btn.textContent ?? '';

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); show('');
    if (val('website') !== '') { form.hidden = true; done.hidden = false; return; } // honeypot: bots fill the hidden field; pretend success, send nothing
    const name = val('name'), phone = val('phone'), email = val('email'), line = val('line');
    if (name.length < 2) return show(err.name);
    if (!phone && !email && !line) return show(err.channel);
    if (email && !/^.+@.+\..+$/.test(email)) return show(err.email);
    if (!checked('consent')) return show(err.consent);
    const num = (s: string) => { const d = s.replace(/[^\d]/g, ''); return d ? Number(d) : undefined; };
    const budget = num(val('budget'));
    const area = val('area'), message = val('message');
    btn.disabled = true; btn.textContent = t.sending || label;
    try {
      await backend.leads.create({
        type: kind as LeadType,
        contact: { name, phone: phone || undefined, email: email || undefined, line: line || undefined, lang: root.dataset.lang },
        payload: {
          dealType: kind === 'other' ? undefined : kind, area: area || undefined, budgetMax: budget, message: message || undefined,
        },
        consentVersion: root.dataset.v ?? '', marketing: checked('marketing'), isTest: root.dataset.test === '1',
        user: userReady ? user : null,
      });
      form.hidden = true; done.hidden = false; form.reset();
      done.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } catch (x) {
      const c = x instanceof BackendAuthError ? x.code : 'unknown';
      show(c === 'permission-denied' ? err.denied : c === 'network' ? err.network : err.unknown);
    } finally { btn.disabled = false; btn.textContent = label; }
  });
  root.querySelector('.lf-again')?.addEventListener('click', () => { done.hidden = true; form.hidden = false; });
}
document.querySelectorAll<HTMLElement>('.leadform').forEach(init);
