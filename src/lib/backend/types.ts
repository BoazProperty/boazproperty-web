// Provider-agnostic contract. Pages talk only to this; the Firebase file is the one swappable implementation.
export type AuthUser = { uid: string; email: string; emailVerified: boolean };
export type AuthErrorCode =
  | 'invalid-credentials' | 'email-in-use' | 'weak-password' | 'invalid-email'
  | 'too-many-requests' | 'network' | 'unknown';
export class BackendAuthError extends Error {
  code: AuthErrorCode;
  constructor(code: AuthErrorCode) { super(code); this.code = code; }
}
export interface AuthApi {
  signUp(email: string, password: string): Promise<AuthUser>;
  signIn(email: string, password: string): Promise<AuthUser>;
  signOut(): Promise<void>;
  sendVerification(): Promise<void>;
  resetPassword(email: string): Promise<void>;
  /** Re-read the account from the server (after the user clicked the e-mail link). */
  refresh(): Promise<AuthUser | null>;
  /** Fires once with the restored session, then on every change. */
  onChange(cb: (u: AuthUser | null) => void): () => void;
}
export interface Backend { auth: AuthApi }
