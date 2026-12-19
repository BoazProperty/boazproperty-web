// Sitewide owner detection. Runs only on devices that have signed in before (boaz_signed). It asks the server
// "am I the owner?" (the database rules answer; see firestore.rules). The result is cached in localStorage ONLY to
// avoid a flash of the wrong screen: it is re-checked on every page load and is never what protects data.
import { backend } from '../lib/backend';

function setOwner(v: boolean) {
  const h = document.documentElement;
  try {
    if (v) {
      localStorage.setItem('boaz_owner', '1');
      if (localStorage.getItem('boaz_admin') !== '1') localStorage.setItem('boaz_admin_src', 'owner');
      localStorage.setItem('boaz_admin', '1');
    } else {
      localStorage.removeItem('boaz_owner');
      if (localStorage.getItem('boaz_admin_src') === 'owner') { localStorage.removeItem('boaz_admin'); localStorage.removeItem('boaz_admin_src'); }
    }
  } catch { /* ignore */ }
  h.classList.toggle('own', v);
  if (v) h.classList.add('adm'); else if (!localStorage.getItem('boaz_admin')) h.classList.remove('adm');
  document.dispatchEvent(new CustomEvent('boaz:owner', { detail: { owner: v, checked: true } }));
}

let signed = false;
try { signed = localStorage.getItem('boaz_signed') === '1'; } catch { /* ignore */ }
if (signed) {
  backend.auth.onChange(async (u) => {
    if (!u) { setOwner(false); return; } // the device remembered a sign-in but the session is gone
    if (!u.emailVerified) { setOwner(false); return; }
    try { setOwner(await backend.access.isOwner()); }
    catch { document.dispatchEvent(new CustomEvent('boaz:owner', { detail: { owner: document.documentElement.classList.contains('own'), checked: false } })); }
  });
} else {
  document.dispatchEvent(new CustomEvent('boaz:owner', { detail: { owner: false, checked: true } }));
}
