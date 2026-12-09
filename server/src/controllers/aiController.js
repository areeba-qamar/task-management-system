import {
    streamChatWithAI
} from '../services/aiService.js';

import { validateChatInput } from '../utils/aiValidation.js';

export const streamChat = async (req, res) => {
    const input = validateChatInput(req.body);

    if (input.error) {
        return res.status(400).json({
            success: false,
            message: input.error
        });
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    res.flushHeaders();

    let disconnected = false;
    let hasContent = false;

    res.on('close', () => {
        disconnected = true;
    });

    const sendEvent = (data) => {
        if (!disconnected && !res.writableEnded) {
            res.write(`data: ${JSON.stringify(data)}\n\n`);
        }
    };

    try {
        for await (const chunk of streamChatWithAI(
            req.user.id,
            input.message,
            input.history
        )) {
            if (disconnected) break;

            hasContent = true;
            sendEvent({ type: 'chunk', content: chunk });
        }

        if (!disconnected) {
            if (hasContent) {
                sendEvent({ type: 'done' });
            } else {
                sendEvent({
                    type: 'error',
                    message: 'AI assistant returned an empty response'
                });
            }
        }

    } catch (error) {
        console.error('AI streaming failed:', error.name);

        sendEvent({
            type: 'error',
            message: error.status === 429
                ? 'AI usage limit reached. Please try again later.'
                : 'Unable to generate AI response'
        });

    } finally {
        if (!disconnected && !res.writableEnded) {
            res.end();
        }
    }
};