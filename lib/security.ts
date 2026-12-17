import crypto from 'node:crypto';

if (typeof window !== 'undefined') {
  throw new Error('lib/security.ts must only be imported in server-side code.');
}

const ENC_PREFIX = 'enc:v1';
const PWD_PREFIX = 'scrypt:v1';

/**
 * Derives a domain-separated 32-byte key from AUTH_ENCRYPTION_KEY via HKDF-SHA256.
 * Falls back to an ephemeral dev-only key derivation ONLY outside production if unset.
 */
function getDerivedKey(purpose: 'pii-aes-256-gcm' | 'email-hmac-index' | 'password-pepper'): Buffer {
  const configuredSecret = process.env.AUTH_ENCRYPTION_KEY;

  if (!configuredSecret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('AUTH_ENCRYPTION_KEY environment variable is required in production.');
    }
    const devMaterial = `${process.env.SUPABASE_URL || 'local'}:${process.env.SUPABASE_PUBLISHABLE_KEY || 'dev'}`;
    return Buffer.from(
      crypto.hkdfSync('sha256', devMaterial, 'growthvoice-dev-salt', purpose, 32)
    );
  }

  return Buffer.from(
    crypto.hkdfSync('sha256', configuredSecret, 'growthvoice-prod-salt-v1', purpose, 32)
  );
}

/**
 * Encrypts sensitive PII (email, contact number) using AES-256-GCM with a fresh 96-bit IV.
 */
export function encryptField(plaintext: string): string {
  const trimmed = plaintext.trim();
  if (!trimmed) return '';

  const key = getDerivedKey('pii-aes-256-gcm');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

  const ciphertext = Buffer.concat([cipher.update(trimmed, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return [
    ENC_PREFIX,
    iv.toString('base64url'),
    authTag.toString('base64url'),
    ciphertext.toString('base64url')
  ].join(':');
}

/**
 * Decrypts an AES-256-GCM field encrypted by `encryptField`.
 * Returns null if authentication tag verification fails or format is invalid.
 */
export function decryptField(payload: string | null | undefined): string | null {
  if (!payload || typeof payload !== 'string') return null;

  if (!payload.startsWith(`${ENC_PREFIX}:`)) {
    return null;
  }

  const parts = payload.split(':');
  // Expected: ['enc', 'v1', iv, authTag, ciphertext]
  if (parts.length !== 5) return null;

  try {
    const [, , ivB64, tagB64, dataB64] = parts;
    const key = getDerivedKey('pii-aes-256-gcm');
    const iv = Buffer.from(ivB64, 'base64url');
    const authTag = Buffer.from(tagB64, 'base64url');
    const ciphertext = Buffer.from(dataB64, 'base64url');

    if (iv.length !== 12 || authTag.length !== 16) return null;

    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);

    const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return plaintext.toString('utf8');
  } catch {
    return null;
  }
}

/**
 * Computes a keyed HMAC-SHA256 blind index for normalized email lookup without plaintext storage.
 */
export function hashEmailIndex(email: string): string {
  const normalized = email.trim().toLowerCase();
  const key = getDerivedKey('email-hmac-index');
  return crypto.createHmac('sha256', key).update(normalized).digest('hex');
}

/**
 * Masks an email address before returning to UI/session state (data minimization).
 */
export function maskEmail(email: string): string {
  const [local, domain] = email.trim().split('@');
  if (!local || !domain) return '';
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}${'*'.repeat(Math.max(2, local.length - visible.length))}@${domain}`;
}

/**
 * Hashes a user password with a random 16-byte salt, server-side HMAC pepper, and scrypt (N=16384).
 * Never stores plaintext or decryptable passwords.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const pepper = getDerivedKey('password-pepper');
  const pepperedInput = crypto.createHmac('sha256', pepper).update(password).digest();

  const derived = crypto.scryptSync(pepperedInput, salt, 64, {
    N: 16384,
    r: 8,
    p: 1
  });

  return `${PWD_PREFIX}:${salt.toString('base64url')}:${derived.toString('base64url')}`;
}

/**
 * Constant-time password verification against a stored `scrypt:v1:...` hash.
 */
export function verifyPassword(password: string, storedHash: string | null | undefined): boolean {
  if (!storedHash || typeof storedHash !== 'string') return false;
  const parts = storedHash.split(':');
  // Expected: ['scrypt', 'v1', salt, derived]
  if (parts.length !== 4 || `${parts[0]}:${parts[1]}` !== PWD_PREFIX) {
    return false;
  }

  try {
    const [, , saltB64, hashB64] = parts;
    const salt = Buffer.from(saltB64, 'base64url');
    const expected = Buffer.from(hashB64, 'base64url');
    const pepper = getDerivedKey('password-pepper');
    const pepperedInput = crypto.createHmac('sha256', pepper).update(password).digest();

    const actual = crypto.scryptSync(pepperedInput, salt, expected.length, {
      N: 16384,
      r: 8,
      p: 1
    });

    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

/**
 * Validates password complexity (min 8 chars, at least 1 letter and 1 digit).
 */
export function validatePasswordStrength(password: string): string | null {
  if (password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (password.length > 128) {
    return 'Password must be 128 characters or fewer.';
  }
  if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
    return 'Password must include at least one letter and one number.';
  }
  return null;
}

/**
 * Extracts client IP safely from proxy headers for rate limiting.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip')?.trim() || '127.0.0.1';
}

/**
 * Same-origin CSRF protection for state-changing POST endpoints.
 */
export function verifySameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) {
    // Allow non-browser server/API calls without Origin header in dev
    return process.env.NODE_ENV !== 'production' || !origin;
  }
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}
