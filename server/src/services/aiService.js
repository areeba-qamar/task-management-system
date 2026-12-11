import {
    generateStreamingResponse
} from './llmService.js';

import { getUserContext } from './contextService.js';

import {
    AI_SYSTEM_PROMPT,
    buildContextMessage
} from '../utils/aiPrompts.js';

import { enforceTokenBudget } from './tokenBudgetService.js';

import {
    getRecentHistory,
    saveMessage
} from './conversationService.js';

const buildMessages = async (userId, message, history = []) => {
    const context = await getUserContext(userId);

    return [
        {
            role: 'system',
            content: AI_SYSTEM_PROMPT
        },
        {
            role: 'user',
            content: buildContextMessage(context)
        },
        ...history.slice(-6),
        {
            role: 'user',
            content: message
        }
    ];
};

export const streamChatWithAI = async function* (
    userId,
    message,
    conversationId,
    signal
) {
    const history = await getRecentHistory(
        conversationId,
        userId
    );

    const messages = await buildMessages(
        userId,
        message,
        history
    );

    signal?.throwIfAborted();

    const reservation = enforceTokenBudget(messages);

    await saveMessage(
        conversationId,
        userId,
        'user',
        message
    );

    let assistantResponse = '';

    try {
        for await (const chunk of generateStreamingResponse(
            messages,
            reservation,
            signal
        )) {
            signal?.throwIfAborted();

            assistantResponse += chunk;

            yield chunk;
        }
    } finally {
        if (assistantResponse.trim()) {
            await saveMessage(
                conversationId,
                userId,
                'assistant',
                assistantResponse
            );
        }
    }
};