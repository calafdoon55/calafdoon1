import { Request, Response, NextFunction } from 'express';

interface RateLimitRecord {
  count: number;
  resetTime: number;
  blockedUntil?: number;
}

const rateLimitStore = new Map<string, RateLimitRecord>();

// Clean up expired records every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, record] of rateLimitStore.entries()) {
    if (record.resetTime < now && (!record.blockedUntil || record.blockedUntil < now)) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || '127.0.0.1';
}

/**
 * Factory for creating custom in-memory rate limiters
 */
export function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  message: string;
  keyPrefix: string;
  blockDurationMs?: number;
}) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = getClientIp(req);
    const key = `${options.keyPrefix}:${ip}`;
    const now = Date.now();

    const record = rateLimitStore.get(key) || {
      count: 0,
      resetTime: now + options.windowMs,
    };

    // Check if IP is currently blocked
    if (record.blockedUntil && record.blockedUntil > now) {
      const remainingSeconds = Math.ceil((record.blockedUntil - now) / 1000);
      return res.status(429).json({
        ok: false,
        error: `Isku dayo badan oo khalad ah! Qalabkaaga si ku-meel-gaar ah ayaa loo hakiyay. Fadlan sug ${remainingSeconds} ilbiriqsi.`,
      });
    }

    // Reset window if expired
    if (now > record.resetTime) {
      record.count = 0;
      record.resetTime = now + options.windowMs;
      record.blockedUntil = undefined;
    }

    record.count++;
    rateLimitStore.set(key, record);

    if (record.count > options.maxRequests) {
      if (options.blockDurationMs) {
        record.blockedUntil = now + options.blockDurationMs;
      }
      return res.status(429).json({
        ok: false,
        error: options.message,
      });
    }

    next();
  };
}

// 1. General API Rate Limiter (Max 120 requests per minute)
export const apiLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 120,
  message: 'Codsiyaad badan ayaa ka yimid qalabkaaga (Rate limit exceeded). Fadlan wax yar sug.',
  keyPrefix: 'api',
});

// 2. Click Tracking Limiter (Max 15 clicks per minute per IP to block auto-click bots)
export const clickLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 15,
  message: 'Gujisyada aad samaynayso aad bay u badan yihiin. Qalab isku mid ah ma gelin karo gujisyo badan.',
  keyPrefix: 'click',
});

// 3. Registration Limiter (Max 6 registrations per 15 minutes per IP to prevent fake account flooding)
export const registerLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 6,
  message: 'Isku dayada diiwaangelintu way bateen. Fadlan sug 15 daqiiqo ka hor inta aadan lambar kale gelin.',
  keyPrefix: 'reg',
});

// 4. Admin Login Brute-force Limiter (Max 5 failed attempts per 15 mins -> 15 min lockout)
export const adminLoginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 5,
  blockDurationMs: 15 * 60 * 1000,
  message: 'Isku-dayo badan oo khalad ah oo Admin! Amniga dartiis nidaamku wuxuu xannibay qalabkan 15 daqiiqo.',
  keyPrefix: 'admin_login',
});

