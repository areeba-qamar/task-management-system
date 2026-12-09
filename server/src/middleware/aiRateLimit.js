import { rateLimit } from 'express-rate-limit';

const createLimiter = (windowMs, limit, keyGenerator, message) => {
    return rateLimit({
        windowMs,
        limit,
        keyGenerator,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        handler: (req, res) => {
            return res.status(429).json({
                success: false,
                message
            });
        }
    });
};

// Per-user limits

export const aiUserMinuteLimiter = createLimiter(
    60 * 1000,
    () => Number(process.env.AI_USER_RPM ?? 5),
    req => req.user.id,
    'AI request limit reached. Please try again shortly.'
);

export const aiUserDailyLimiter = createLimiter(
    24 * 60 * 60 * 1000,
    () => Number(process.env.AI_USER_RPD ?? 50),
    req => req.user.id,
    'Your daily AI request limit has been reached.'
);

// Application-wide limits

export const aiGlobalMinuteLimiter = createLimiter(
    60 * 1000,
    () => Number(process.env.AI_GLOBAL_RPM ?? 25),
    () => 'global-ai',
    'AI assistant is currently busy. Please try again shortly.'
);

export const aiGlobalDailyLimiter = createLimiter(
    24 * 60 * 60 * 1000,
    () => Number(process.env.AI_GLOBAL_RPD ?? 900),
    () => 'global-ai',
    'The application daily AI request limit has been reached.'
);