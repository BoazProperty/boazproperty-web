// Provider-agnostic contract. Pages talk only to this; the Firebase file is the one swappable implementation.
export type AuthUser = { uid: string; email: string; emailVerified: boolean; displayName: string; hasPassword: boolean; isNew?: boolean };
export type AuthErrorCode =
  | 'invalid-credentials' | 'email-in-use' | 'weak-password' | 'invalid-email'
  | 'too-many-requests' | 'network' | 'popup-closed' | 'popup-blocked'
  | 'provider-disabled' | 'unauthorized-domain' | 'permission-denied' | 'unknown';
export class BackendAuthError extends Error {
  code: AuthErrorCode;
  constructor(code: AuthErrorCode) { super(code); this.code = code; }
}
export type Profile = { displayName: string; phone: string; lineId: string; photo: string };
/** PDPA consent record kept with the profile (version = text version the person accepted). */
export type Consent = { accepted: boolean; version: string; at: number; marketing: boolean };
export interface AuthApi {
  signUp(email: string, password: string): Promise<AuthUser>;
  signIn(email: string, password: string): Promise<AuthUser>;
  signInWithGoogle(): Promise<AuthUser>;
  signOut(): Promise<void>;
  sendVerification(): Promise<void>;
  resetPassword(email: string): Promise<void>;
  changePassword(current: string, next: string): Promise<void>;
  /** For accounts that signed in with a provider only (e.g. Google): add a password so e-mail sign-in works too. */
  setPassword(next: string): Promise<void>;
  setDisplayName(name: string): Promise<void>;
  /** Re-read the account from the server (after the user clicked the e-mail link). */
  refresh(): Promise<AuthUser | null>;
  /** Fires once with the restored session, then on every change. */
  onChange(cb: (u: AuthUser | null) => void): () => void;
}
export interface ProfileApi {
  get(uid: string): Promise<Profile>;
  save(uid: string, p: Partial<Profile>): Promise<void>;
  getConsent(uid: string): Promise<Consent>;
  /** Records acceptance of the privacy notice (time + version) and the marketing choice. */
  saveConsent(uid: string, version: string, marketing: boolean): Promise<void>;
  /** Changes only the marketing choice (withdrawing or giving marketing consent). */
  setMarketing(uid: string, marketing: boolean): Promise<void>;
}
/** Role checks answered by the server (the database rules decide; the browser only asks). */
export interface AccessApi {
  /** true only for the account saved as the site owner. Rejects on network problems so callers can keep the last known state. */
  isOwner(): Promise<boolean>;
}

export type LeadType = 'buy' | 'rent' | 'other' | 'viewing' | 'sell' | 'lease' | 'agent';
export type LeadStatus = 'new' | 'pending' | 'doing' | 'closed';
export type LeadResult = 'won' | 'lost' | 'not_interested' | 'spam' | 'approved' | 'rejected';
export type LeadContact = { name: string; phone?: string; email?: string; line?: string; lang?: string };
export type LeadPayload = { listingId?: string; dealType?: 'buy' | 'rent'; propertyType?: string; area?: string; budgetMin?: number; budgetMax?: number; askingPrice?: number; message?: string; preferredAt?: string };
/** What a form sends. `user` = the signed-in person (if any) so the request is linked to their account. */
export type LeadInput = {
  type: LeadType; contact: LeadContact; payload: LeadPayload;
  consentVersion: string; marketing: boolean; isTest: boolean;
  user?: { uid: string; email: string; emailVerified: boolean } | null;
};
/** Tick-matrix step: s = 'd' draft (yellow) | 'o' done (green). Key = step number as text ('1'..). */
export type LeadStepEdit = { at: number; by: string; was?: string; why?: string };
export type LeadStep = { s: 'd' | 'o'; at: number; note?: string; edits?: LeadStepEdit[] };
export type Lead = {
  id: string; type: LeadType; status: LeadStatus; result: LeadResult | null; contact: LeadContact; payload: LeadPayload;
  marketing: boolean; consentVersion: string; consentAt: number; verified: boolean; createdByUid: string | null;
  assignedTo: string | null; createdAt: number; firstReadAt: number | null; firstContactAt: number | null; isTest: boolean;
  steps: Record<string, LeadStep>;
};
export type LeadPatch = { type?: LeadType; status?: LeadStatus; result?: LeadResult | null; assignedTo?: string | null; firstReadAt?: number; firstContactAt?: number; steps?: Record<string, LeadStep> };
export type LeadEvent = { action: string; from?: string; to?: string; note?: string };
export interface LeadApi {
  /** Saves a request. Resolves only after the server confirmed it; rejects (BackendAuthError) otherwise. */
  create(input: LeadInput): Promise<void>;
  /** Owner only: newest first (max 300). */
  listAll(): Promise<Lead[]>;
  /** Owner only: change workflow fields and append a history entry. */
  update(id: string, patch: LeadPatch, event: LeadEvent): Promise<void>;
  /** Owner only, test data only (isTest = true). */
  removeTest(id: string): Promise<void>;
}

export interface Backend { auth: AuthApi; profile: ProfileApi; access: AccessApi; leads: LeadApi }
