import { generateResponse } from './llmService.js';
import { getUserContext } from './contextService.js';
import {
    AI_SYSTEM_PROMPT,
    buildContextMessage
} from '../utils/aiPrompts.js';

export const chatWithAI = async (userId, message, history = []) => {
    const context = await getUserContext(userId);

    const messages = [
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

    return await generateResponse(messages);
};