// Catches the typos that silently create an account nobody can ever verify (e.g. gmail.con).
const FIX: Record<string, string> = {
  'gmail.con': 'gmail.com', 'gmail.cmo': 'gmail.com', 'gmail.co': 'gmail.com', 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.comm': 'gmail.com',
  'hotmail.con': 'hotmail.com', 'yahoo.con': 'yahoo.com', 'outlook.con': 'outlook.com', 'icloud.con': 'icloud.com',
};
export type EmailIssue = { kind: 'invalid' } | { kind: 'typo'; suggest: string } | null;
export function emailIssue(email: string): EmailIssue {
  const m = email.trim().toLowerCase().match(/^([^@\s]+)@([^@\s]+\.[^@\s]+)$/);
  if (!m) return { kind: 'invalid' };
  const [, local, dom] = m;
  if (FIX[dom]) return { kind: 'typo', suggest: `${local}@${FIX[dom]}` };
  if (dom.endsWith('.con')) return { kind: 'typo', suggest: `${local}@${dom.slice(0, -1)}m` };
  return null;
}
