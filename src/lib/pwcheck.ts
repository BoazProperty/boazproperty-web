export type PwState = { len: boolean; lower: boolean; upper: boolean; digit: boolean };
export const pwState = (p: string): PwState => ({ len: p.length >= 8, lower: /[a-z]/.test(p), upper: /[A-Z]/.test(p), digit: /\d/.test(p) });
/** Required: 8+ characters, at least one letter and one digit. Upper+lower case is recommended, not required. */
export const pwOk = (s: PwState) => s.len && (s.lower || s.upper) && s.digit;
