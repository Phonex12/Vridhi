const buckets = new Map();

export function createRateLimiter({ windowMs = 60_000, maxRequests = 20 } = {}) {
  return function rateLimiter(req, res, next) {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const record = buckets.get(key);

    if (!record || now > record.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (record.count >= maxRequests) {
      return res.status(429).json({
        success: false,
        message: 'Too many requests. Please wait a moment before submitting again.',
      });
    }

    record.count += 1;
    return next();
  };
}
