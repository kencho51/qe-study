/**
 * Simple client-side gate for the public Pages URL.
 * This is not real privacy: the built JS and study content are still downloadable.
 */

const SESSION_KEY = 'qe-study-auth-v1';

function expectedHash() {
  const h = import.meta.env.VITE_AUTH_HASH;
  return typeof h === 'string' && h.trim() ? h.trim().toLowerCase() : '';
}

export async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * @returns {'configured'|'dev-bypass'|'dev-missing'|'prod-missing'}
 */
export function authConfigStatus() {
  if (expectedHash()) return 'configured';
  // import.meta.env.DEV is false in production builds, so a local bypass cannot ship.
  if (import.meta.env.DEV && import.meta.env.VITE_AUTH_DEV_BYPASS === '1') return 'dev-bypass';
  if (import.meta.env.DEV) return 'dev-missing';
  return 'prod-missing';
}

export function isAuthenticated() {
  const status = authConfigStatus();
  if (status === 'dev-bypass') return true;
  if (status !== 'configured') return false;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return typeof parsed?.hash === 'string' && parsed.hash.toLowerCase() === expectedHash();
  } catch {
    return false;
  }
}

export async function tryLogin(password) {
  const status = authConfigStatus();
  if (status === 'dev-bypass') return { ok: true };
  if (status !== 'configured') {
    return { ok: false, reason: status };
  }
  const hash = await sha256Hex(password);
  if (hash !== expectedHash()) {
    return { ok: false, reason: 'bad-password' };
  }
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ hash, at: new Date().toISOString() }),
  );
  return { ok: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
