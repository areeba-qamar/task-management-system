import express from 'express';

import {
    chat,
    streamChat
} from '../controllers/aiController.js';

import { protect } from '../middleware/authMiddleware.js';

import {
    aiUserMinuteLimiter,
    aiUserDailyLimiter,
    aiGlobalMinuteLimiter,
    aiGlobalDailyLimiter
} from '../middleware/aiRateLimit.js';

const router = express.Router();

router.use(protect);

router.use(
    aiUserMinuteLimiter,
    aiUserDailyLimiter,
    aiGlobalMinuteLimiter,
    aiGlobalDailyLimiter
);

router.post('/chat', chat);
router.post('/chat/stream', streamChat);

export default router;