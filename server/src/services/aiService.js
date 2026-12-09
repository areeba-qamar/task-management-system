import {
    generateResponse,
    generateStreamingResponse
} from './llmService.js';

import { getUserContext } from './contextService.js';

import {
    AI_SYSTEM_PROMPT,
    buildContextMessage
} from '../utils/aiPrompts.js';

import { enforceTokenBudget } from './tokenBudgetService.js';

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

export const chatWithAI = async (
    userId, message, history = []
) => {
    const messages = await buildMessages(
        userId, message, history
    );

    const reservation = enforceTokenBudget(messages);

    return await generateResponse(messages, reservation);
};

export const streamChatWithAI = async function* (
    userId, message, history = []
) {
    const messages = await buildMessages(
        userId, message, history
    );

    const reservation = enforceTokenBudget(messages);

    yield* generateStreamingResponse(messages, reservation);
};