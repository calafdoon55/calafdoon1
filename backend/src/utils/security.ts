import crypto from 'crypto';

const ADMIN_SECRET_PIN = process.env.ADMIN_PIN || 'calafdoon2026';
const TOKEN_SECRET = process.env.TOKEN_SECRET || 'calafdoon-super-secret-security-salt-2026-somex';

/**
 * Validates and normalizes Somali mobile numbers.
 * Supports:
 * - Hormuud / South & Central: 61, 77
 * - Somtel: 62, 65, 66
 * - Telesom (Somaliland): 63
 * - Golis (Puntland): 90, 68, 69
 * Accepts formats: +25261XXXXXXX, 0025261XXXXXXX, 25261XXXXXXX, 061XXXXXXX, 61XXXXXXX
 * Rejects repeated digits (1111111, 0000000, etc.) and non-Somali phone numbers.
 */
export function validateAndNormalizeSomaliPhone(rawPhone: string): {
  valid: boolean;
  cleanPhone: string;
  error?: string;
  operator?: string;
} {
  if (!rawPhone || typeof rawPhone !== 'string') {
    return { valid: false, cleanPhone: '', error: 'Fadlan geli lambarkaaga moobilka' };
  }

  // Strip non-numeric characters
  let clean = rawPhone.replace(/\D/g, '');

  // Strip international prefix (00252 or 252)
  if (clean.startsWith('00252')) {
    clean = clean.slice(5);
  } else if (clean.startsWith('252')) {
    clean = clean.slice(3);
  }

  // Strip leading 0 (e.g. 061XXXXXXX -> 61XXXXXXX)
  if (clean.startsWith('0')) {
    clean = clean.slice(1);
  }

  // Somali mobile numbers are 9 digits (or 8 digits in some older formats)
  if (clean.length < 8 || clean.length > 10) {
    return {
      valid: false,
      cleanPhone: clean,
      error: 'Dhererka lambarkaagu ma saxna. Lambarka Soomaaliyeed waa inuu ka koobnaadaa 8-9 lambar (Tusaale: 61XXXXXXX)',
    };
  }

  // Reject repeated single digits (e.g. 000000000, 111111111, etc.)
  if (/^(\d)\1+$/.test(clean)) {
    return {
      valid: false,
      cleanPhone: clean,
      error: 'Lambarka aad gelisay ma ahan mid sax ah (Fake number)',
    };
  }

  // Reject sequential numbers (e.g. 12345678, 98765432)
  if ('1234567890'.includes(clean) || '0987654321'.includes(clean)) {
    return {
      valid: false,
      cleanPhone: clean,
      error: 'Fadlan geli lambar dhab ah oo shaqaynaya',
    };
  }

  // Check valid Somali mobile operator prefixes
  const prefix2 = clean.slice(0, 2);
  let operator = '';

  if (['61', '77'].includes(prefix2)) {
    operator = 'Hormuud Telecom';
  } else if (['62', '65', '66'].includes(prefix2)) {
    operator = 'Somtel';
  } else if (prefix2 === '63') {
    operator = 'Telesom';
  } else if (['90', '68', '69'].includes(prefix2)) {
    operator = 'Golis Telecom';
  } else {
    return {
      valid: false,
      cleanPhone: clean,
      error: 'Fadlan geli lambar Soomaaliyeed oo sax ah (Tusaale: 61XXXXXXX, 62XXXXXXX, 63XXXXXXX, ama 90XXXXXXX)',
    };
  }

  return { valid: true, cleanPhone: clean, operator };
}

/**
 * Timing-safe string comparison to prevent timing attacks on Admin PIN
 */
export function timingSafeCompare(a: string, b: string): boolean {
  try {
    const bufA = Buffer.from(a, 'utf8');
    const bufB = Buffer.from(b, 'utf8');
    if (bufA.length !== bufB.length) {
      return false;
    }
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
}

/**
 * Generates an HMAC-based session token for admin authentication
 */
export function generateAdminToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  const payload = `admin_${expiresAt}`;
  const hmac = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('hex');
  const token = Buffer.from(`${payload}.${hmac}`).toString('base64');
  return { token, expiresAt };
}

/**
 * Validates an admin token or secret PIN
 */
export function verifyAdminCredential(credential: string | undefined): boolean {
  if (!credential) return false;

  const trimmed = credential.trim();

  // 1. Check direct PIN with timing-safe comparison
  if (timingSafeCompare(trimmed, ADMIN_SECRET_PIN)) {
    return true;
  }

  // 2. Check signed Admin Token
  try {
    const decoded = Buffer.from(trimmed, 'base64').toString('utf8');
    const parts = decoded.split('.');
    if (parts.length !== 2) return false;

    const [payload, signature] = parts;
    const [role, expiresStr] = payload.split('_');

    if (role !== 'admin') return false;

    const expiresAt = Number(expiresStr);
    if (!expiresAt || expiresAt < Date.now()) {
      return false; // Token expired
    }

    const expectedHmac = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('hex');
    return timingSafeCompare(signature, expectedHmac);
  } catch {
    return false;
  }
}

/**
 * Sanitizes input to prevent XSS and injection attacks
 */
export function sanitizeText(text: string | undefined, maxLength = 255): string {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/[<>'"`;()]/g, '') // strip dangerous injection chars
    .trim()
    .slice(0, maxLength);
}

