import express from 'express';
import { streamChat } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

import {
    aiUserMinuteLimiter,
    aiUserDailyLimiter,
    aiGlobalMinuteLimiter,
    aiGlobalDailyLimiter
} from '../middleware/aiRateLimit.js';

const router = express.Router();

router.post(
    '/chat/stream',
    protect,
    aiUserMinuteLimiter,
    aiUserDailyLimiter,
    aiGlobalMinuteLimiter,
    aiGlobalDailyLimiter,
    streamChat
);

export default router;