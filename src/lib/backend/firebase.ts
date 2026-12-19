import { firebaseConfig } from './config';
import { BackendAuthError, type AuthApi, type AuthErrorCode, type AuthUser, type Backend } from './types';

// The SDK is loaded on demand so pages that never touch accounts do not download it.
let sdk: Promise<{ a: typeof import('firebase/auth'); auth: import('firebase/auth').Auth }> | null = null;
function load() {
  if (!sdk) {
    sdk = (async () => {
      const [{ initializeApp, getApps }, a] = await Promise.all([import('firebase/app'), import('firebase/auth')]);
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      const auth = a.getAuth(app);
      auth.languageCode = 'th';
      return { a, auth };
    })();
  }
  return sdk;
}

const MAP: Record<string, AuthErrorCode> = {
  'auth/invalid-credential': 'invalid-credentials',
  'auth/wrong-password': 'invalid-credentials',
  'auth/user-not-found': 'invalid-credentials',
  'auth/invalid-login-credentials': 'invalid-credentials',
  'auth/email-already-in-use': 'email-in-use',
  'auth/weak-password': 'weak-password',
  'auth/invalid-email': 'invalid-email',
  'auth/too-many-requests': 'too-many-requests',
  'auth/network-request-failed': 'network',
};
function wrap(e: unknown): never {
  const code = (e as { code?: string })?.code ?? '';
  throw new BackendAuthError(MAP[code] ?? 'unknown');
}
const toUser = (u: import('firebase/auth').User | null): AuthUser | null =>
  u ? { uid: u.uid, email: u.email ?? '', emailVerified: u.emailVerified } : null;

const auth: AuthApi = {
  async signUp(email, password) {
    const { a, auth } = await load();
    try {
      const c = await a.createUserWithEmailAndPassword(auth, email, password);
      try { await a.sendEmailVerification(c.user); } catch { /* user can resend from the account panel */ }
      return toUser(c.user)!;
    } catch (e) { return wrap(e); }
  },
  async signIn(email, password) {
    const { a, auth } = await load();
    try { return toUser((await a.signInWithEmailAndPassword(auth, email, password)).user)!; } catch (e) { return wrap(e); }
  },
  async signOut() { const { a, auth } = await load(); await a.signOut(auth); },
  async sendVerification() {
    const { a, auth } = await load();
    if (!auth.currentUser) throw new BackendAuthError('unknown');
    try { await a.sendEmailVerification(auth.currentUser); } catch (e) { wrap(e); }
  },
  async resetPassword(email) {
    const { a, auth } = await load();
    try { await a.sendPasswordResetEmail(auth, email); } catch (e) { wrap(e); }
  },
  async refresh() {
    const { auth } = await load();
    if (!auth.currentUser) return null;
    await auth.currentUser.reload();
    return toUser(auth.currentUser);
  },
  onChange(cb) {
    let off = () => {}; let dead = false;
    load().then(({ a, auth }) => { if (!dead) off = a.onAuthStateChanged(auth, (u) => cb(toUser(u))); });
    return () => { dead = true; off(); };
  },
};

export const firebaseBackend: Backend = { auth };
