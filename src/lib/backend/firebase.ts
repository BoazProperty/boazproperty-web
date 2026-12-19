import { firebaseConfig } from './config';
import { BackendAuthError, type Lead, type LeadApi, type AccessApi, type AuthApi, type AuthErrorCode, type AuthUser, type Backend, type Profile, type ProfileApi } from './types';

// The SDK is loaded on demand so pages that never touch accounts do not download it.
let sdk: Promise<{ a: typeof import('firebase/auth'); auth: import('firebase/auth').Auth; app: import('firebase/app').FirebaseApp }> | null = null;
function load() {
  if (!sdk) {
    sdk = (async () => {
      const [{ initializeApp, getApps }, a] = await Promise.all([import('firebase/app'), import('firebase/auth')]);
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      const auth = a.getAuth(app);
      auth.languageCode = 'th';
      // Test builds only (PUBLIC_EMULATOR=1): talk to the local emulators, never to the real project.
      if (import.meta.env.PUBLIC_EMULATOR === '1') a.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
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
      const s = await f.getDoc(f.doc((await fdb()).db, 'users', uid));
      const d = (s.exists() ? s.data() : {}) as Partial<Profile>;
      return { displayName: d.displayName ?? '', phone: d.phone ?? '', lineId: d.lineId ?? '', photo: d.photo ?? '' };
    } catch (e) { return wrap(e); }
  },
  async save(uid, p) {
    const { app } = await load(); const f = await import('firebase/firestore');
    try { await f.setDoc(f.doc((await fdb()).db, 'users', uid), { ...p, updatedAt: Date.now() }, { merge: true }); } catch (e) { wrap(e); }
  },
  async getConsent(uid) {
    const { app } = await load(); const f = await import('firebase/firestore');
    try {
      const s = await f.getDoc(f.doc((await fdb()).db, 'users', uid));
      const d = (s.exists() ? s.data() : {}) as { consent?: { pdpa?: boolean; version?: string; at?: number }; marketing?: boolean };
      return { accepted: d.consent?.pdpa === true, version: d.consent?.version ?? '', at: d.consent?.at ?? 0, marketing: d.marketing === true };
    } catch (e) { return wrap(e); }
  },
  async saveConsent(uid, version, marketing) {
    const { app } = await load(); const f = await import('firebase/firestore');
    const now = Date.now();
    try { await f.setDoc(f.doc((await fdb()).db, 'users', uid), { consent: { pdpa: true, version, at: now }, marketing, updatedAt: now }, { merge: true }); } catch (e) { wrap(e); }
  },
  async setMarketing(uid, marketing) {
    const { app } = await load(); const f = await import('firebase/firestore');
    try { await f.setDoc(f.doc((await fdb()).db, 'users', uid), { marketing, updatedAt: Date.now() }, { merge: true }); } catch (e) { wrap(e); }
  },
};

// Owner check: config/owner can be read only by the uid stored inside it (see firestore.rules), so a successful read = owner.
const access: AccessApi = {
  async isOwner() {
    const { app, auth } = await load(); const f = await import('firebase/firestore');
    const u = auth.currentUser; if (!u) return false;
    try {
      const s = await f.getDoc(f.doc((await fdb()).db, 'config', 'owner'));
      return s.exists() && s.data()?.uid === u.uid;
    } catch (e) {
      if ((e as { code?: string })?.code === 'permission-denied') return false; // not the owner (or no owner document yet)
      throw e;
    }
  },
};

// Firestore handle (emulator-aware for test builds).
const dbReady = new WeakSet<object>();
async function fdb() {
  const { app } = await load(); const f = await import('firebase/firestore'); const db = f.getFirestore(app);
  if (import.meta.env.PUBLIC_EMULATOR === '1' && !dbReady.has(db)) { f.connectFirestoreEmulator(db, '127.0.0.1', 8089); dbReady.add(db); }
  return { f, db };
}
const clean = <T extends Record<string, unknown>>(o: T): T => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== '')) as T;
const withTimeout = <T,>(p: Promise<T>, ms: number): Promise<T> =>
  Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new BackendAuthError('network')), ms))]);

// Customer requests: Firestore `leads/{id}` (rules: guests may only create; see firestore.rules + BLUEPRINT section 17).
const leads: LeadApi = {
  async create(i) {
    const { f, db } = await fdb(); const now = Date.now();
    const u = i.user ?? null;
    const email = i.contact.email ?? '';
    const verified = !!(u && u.emailVerified && email !== '' && email === u.email);
    const doc = {
      type: i.type, status: 'new',
      contact: clean({ ...i.contact }), payload: clean({ ...i.payload }),
      consent: { pdpa: true, version: i.consentVersion, at: now }, marketing: i.marketing,
      createdByUid: u ? u.uid : null, assignedTo: null, verified, createdAt: now, isTest: i.isTest,
    };
    try { await withTimeout(f.addDoc(f.collection(db, 'leads'), doc), 20000); } catch (e) { if (e instanceof BackendAuthError) throw e; wrap(e); }
  },
  async listAll() {
    const { f, db } = await fdb();
    try {
      const s = await f.getDocs(f.query(f.collection(db, 'leads'), f.orderBy('createdAt', 'desc'), f.limit(300)));
      // V63: internal steps/notes live in leads/{id}/private/work (owner-only); one collection-group query loads them all.
      const work: Record<string, Record<string, any>> = {};
      let w: Awaited<ReturnType<typeof f.getDocs>> | null = null;
      try { w = await f.getDocs(f.collectionGroup(db, 'private')); } catch { /* rules not published yet: show the list without ticks */ }
      w?.docs.forEach((d) => { const lid = d.ref.parent.parent?.id; if (lid && d.id === 'work') work[lid] = (d.data() as any).steps ?? {}; });
      return s.docs.map((d) => {
        const x = d.data() as Record<string, any>;
        return {
          id: d.id, type: x.type, status: x.status, result: x.result ?? null, contact: x.contact ?? { name: '' }, payload: x.payload ?? {},
          marketing: x.marketing === true, consentVersion: x.consent?.version ?? '', consentAt: x.consent?.at ?? 0, verified: x.verified === true,
          createdByUid: x.createdByUid ?? null, assignedTo: x.assignedTo ?? null, createdAt: x.createdAt ?? 0,
          firstReadAt: x.firstReadAt ?? null, firstContactAt: x.firstContactAt ?? null, isTest: x.isTest === true, steps: work[d.id] ?? {},
        } as Lead;
      });
    } catch (e) { return wrap(e); }
  },
  async update(id, patch, event) {
    const { f, db } = await fdb(); const { auth } = await load(); const now = Date.now();
    const uid = auth.currentUser?.uid; if (!uid) throw new BackendAuthError('permission-denied');
    try {
      const { steps, ...main } = patch;
      if (steps) await f.setDoc(f.doc(db, 'leads', id, 'private', 'work'), { steps, updatedAt: now });
      await f.updateDoc(f.doc(db, 'leads', id), { ...main, updatedAt: now });
      await f.addDoc(f.collection(db, 'leads', id, 'events'), clean({ at: now, byUid: uid, ...event }));
    } catch (e) { wrap(e); }
  },
  async removeTest(id) {
    const { f, db } = await fdb();
    try { await f.deleteDoc(f.doc(db, 'leads', id, 'private', 'work')); await f.deleteDoc(f.doc(db, 'leads', id)); } catch (e) { wrap(e); }
  },
};

export const firebaseBackend: Backend = { auth, profile, access, leads };
