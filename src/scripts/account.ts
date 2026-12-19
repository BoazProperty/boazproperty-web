// Sitewide sign-out handler. Loads the auth SDK only when a signed-in hint exists on this device.
import { backend } from '../lib/backend';
document.addEventListener('click', async (e) => {
  const lo = (e.target as Element | null)?.closest?.('.logout');
  if (!lo) return;
  e.preventDefault();
  let signed = false;
  try { signed = localStorage.getItem('boaz_signed') === '1'; } catch { /* ignore */ }
  try { localStorage.removeItem('boaz_admin'); localStorage.removeItem('boaz_view'); localStorage.removeItem('boaz_signed'); localStorage.removeItem('boaz_owner'); localStorage.removeItem('boaz_admin_src'); } catch { /* ignore */ }
  if (signed) { try { await backend.auth.signOut(); } catch { /* still leave */ } }
  const seg = location.pathname.split('/')[1];
  location.href = /^(th|en|ru|zh|de|no|fr|it)$/.test(seg) ? '/' + seg + '/' : '/';
});
