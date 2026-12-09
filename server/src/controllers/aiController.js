import { streamChatWithAI } from '../services/aiService.js';
import { validateChatInput } from '../utils/aiValidation.js';

export const streamChat = async (req, res) => {
    const input = validateChatInput(req.body);

    if (input.error) {
        return res.status(400).json({
            success: false,
            message: input.error
        });
    }

    const abortController = new AbortController();

    res.once('close', () => {
        abortController.abort();
    });

    const startStream = () => {
        if (res.headersSent) return;

        res.setHeader(
            'Content-Type',
            'text/event-stream; charset=utf-8'
        );
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        res.setHeader('X-Accel-Buffering', 'no');
        res.flushHeaders();
    };

    const sendEvent = (data) => {
        if (!res.destroyed && !res.writableEnded) {
            startStream();
            res.write(`data: ${JSON.stringify(data)}\n\n`);
        }
    };

    let hasContent = false;

    try {
        for await (const chunk of streamChatWithAI(
            req.user.id,
            input.message,
            input.history,
            abortController.signal
        )) {
            if (abortController.signal.aborted) break;

            hasContent = true;

            sendEvent({
                type: 'chunk',
                content: chunk
            });
        }

        if (!abortController.signal.aborted) {
            sendEvent(
                hasContent
                    ? { type: 'done' }
                    : {
                        type: 'error',
                        message: 'AI assistant returned an empty response.'
                    }
            );
        }
    } catch (error) {
        if (abortController.signal.aborted) return;

        console.error('AI streaming failed:', error.name);

        let message = 'Unable to generate AI response.';
        let status = 500;

        if (error.status === 400) {
            status = 400;
            message = 'AI request could not be processed. Try shortening your conversation.';
        } else if (error.status === 429) {
            status = 429;
            message = 'AI usage limit reached. Please try again later.';
        } else if (error.code === 'AI_RESPONSE_TRUNCATED') {
            message = error.message;
            status = 502;
        }

        if (!res.headersSent) {
            return res.status(status).json({
                success: false,
                message
            });
        }

        sendEvent({
            type: 'error',
            message
        });
    } finally {
        if (!res.destroyed && !res.writableEnded) {
            res.end();
        }
    }
};