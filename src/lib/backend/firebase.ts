import { firebaseConfig } from './config';
import { BackendAuthError, type AccessApi, type AuthApi, type AuthErrorCode, type AuthUser, type Backend, type Profile, type ProfileApi } from './types';

// The SDK is loaded on demand so pages that never touch accounts do not download it.
let sdk: Promise<{ a: typeof import('firebase/auth'); auth: import('firebase/auth').Auth; app: import('firebase/app').FirebaseApp }> | null = null;
function load() {
  if (!sdk) {
    sdk = (async () => {
      const [{ initializeApp, getApps }, a] = await Promise.all([import('firebase/app'), import('firebase/auth')]);
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      const auth = a.getAuth(app);
      auth.languageCode = 'th';
      return { a, auth, app };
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
  'auth/popup-closed-by-user': 'popup-closed',
  'auth/cancelled-popup-request': 'popup-closed',
  'auth/popup-blocked': 'popup-blocked',
  'auth/operation-not-allowed': 'provider-disabled',
  'auth/unauthorized-domain': 'unauthorized-domain',
  'permission-denied': 'permission-denied',
};
function wrap(e: unknown): never {
  const code = (e as { code?: string })?.code ?? '';
  throw new BackendAuthError(MAP[code] ?? 'unknown');
}
const toUser = (u: import('firebase/auth').User | null, isNew = false): AuthUser | null =>
  u ? {
    uid: u.uid, email: u.email ?? '', emailVerified: u.emailVerified, displayName: u.displayName ?? '',
    hasPassword: u.providerData.some((p) => p.providerId === 'password'), isNew,
  } : null;

const auth: AuthApi = {
  async signUp(email, password) {
    const { a, auth } = await load();
    try {
      const c = await a.createUserWithEmailAndPassword(auth, email, password);
      try { await a.sendEmailVerification(c.user); } catch { /* user can resend from the profile page */ }
      return toUser(c.user, true)!;
    } catch (e) { return wrap(e); }
  },
  async signIn(email, password) {
    const { a, auth } = await load();
    try { return toUser((await a.signInWithEmailAndPassword(auth, email, password)).user)!; } catch (e) { return wrap(e); }
  },
  async signInWithGoogle() {
    const { a, auth } = await load();
    try {
      const prov = new a.GoogleAuthProvider(); prov.setCustomParameters({ prompt: 'select_account' });
      const r = await a.signInWithPopup(auth, prov);
      return toUser(r.user, a.getAdditionalUserInfo(r)?.isNewUser === true)!;
    } catch (e) { return wrap(e); }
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
  async changePassword(current, next) {
    const { a, auth } = await load();
    const u = auth.currentUser;
    if (!u || !u.email) throw new BackendAuthError('unknown');
    try {
      await a.reauthenticateWithCredential(u, a.EmailAuthProvider.credential(u.email, current));
      await a.updatePassword(u, next);
    } catch (e) { wrap(e); }
  },
  async setPassword(next) {
    const { a, auth } = await load();
    const u = auth.currentUser;
    if (!u || !u.email) throw new BackendAuthError('unknown');
    const link = () => a.linkWithCredential(u, a.EmailAuthProvider.credential(u.email!, next));
    try {
      try { await link(); }
      catch (e) {
        // Security-sensitive change after a long session: confirm identity again with Google, then retry once.
        if ((e as { code?: string })?.code !== 'auth/requires-recent-login') throw e;
        const prov = new a.GoogleAuthProvider(); prov.setCustomParameters({ prompt: 'select_account' });
        await a.reauthenticateWithPopup(u, prov);
        await link();
      }
    } catch (e) { wrap(e); }
  },
  async setDisplayName(name) {
    const { a, auth } = await load();
    if (!auth.currentUser) throw new BackendAuthError('unknown');
    try { await a.updateProfile(auth.currentUser, { displayName: name }); } catch (e) { wrap(e); }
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

// Profile data lives in Firestore `users/{uid}` (only the owner of the document may read/write it; see firestore.rules).
const profile: ProfileApi = {
  async get(uid) {
    const { app } = await load(); const f = await import('firebase/firestore');
    try {
      const s = await f.getDoc(f.doc(f.getFirestore(app), 'users', uid));
      const d = (s.exists() ? s.data() : {}) as Partial<Profile>;
      return { displayName: d.displayName ?? '', phone: d.phone ?? '', lineId: d.lineId ?? '', photo: d.photo ?? '' };
    } catch (e) { return wrap(e); }
  },
  async save(uid, p) {
    const { app } = await load(); const f = await import('firebase/firestore');
    try { await f.setDoc(f.doc(f.getFirestore(app), 'users', uid), { ...p, updatedAt: Date.now() }, { merge: true }); } catch (e) { wrap(e); }
  },
  async getConsent(uid) {
    const { app } = await load(); const f = await import('firebase/firestore');
    try {
      const s = await f.getDoc(f.doc(f.getFirestore(app), 'users', uid));
      const d = (s.exists() ? s.data() : {}) as { consent?: { pdpa?: boolean; version?: string; at?: number }; marketing?: boolean };
      return { accepted: d.consent?.pdpa === true, version: d.consent?.version ?? '', at: d.consent?.at ?? 0, marketing: d.marketing === true };
    } catch (e) { return wrap(e); }
  },
  async saveConsent(uid, version, marketing) {
    const { app } = await load(); const f = await import('firebase/firestore');
    const now = Date.now();
    try { await f.setDoc(f.doc(f.getFirestore(app), 'users', uid), { consent: { pdpa: true, version, at: now }, marketing, updatedAt: now }, { merge: true }); } catch (e) { wrap(e); }
  },
  async setMarketing(uid, marketing) {
    const { app } = await load(); const f = await import('firebase/firestore');
    try { await f.setDoc(f.doc(f.getFirestore(app), 'users', uid), { marketing, updatedAt: Date.now() }, { merge: true }); } catch (e) { wrap(e); }
  },
};

// Owner check: config/owner can be read only by the uid stored inside it (see firestore.rules), so a successful read = owner.
const access: AccessApi = {
  async isOwner() {
    const { app, auth } = await load(); const f = await import('firebase/firestore');
    const u = auth.currentUser; if (!u) return false;
    try {
      const s = await f.getDoc(f.doc(f.getFirestore(app), 'config', 'owner'));
      return s.exists() && s.data()?.uid === u.uid;
    } catch (e) {
      if ((e as { code?: string })?.code === 'permission-denied') return false; // not the owner (or no owner document yet)
      throw e;
    }
  },
};

export const firebaseBackend: Backend = { auth, profile, access };
