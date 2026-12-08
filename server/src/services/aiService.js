import { generateResponse } from './llmService.js';
import { getUserContext } from './contextService.js';
import {
    AI_SYSTEM_PROMPT,
    buildContextMessage
} from '../utils/aiPrompts.js';

export const chatWithAI = async (userId, message) => {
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
        {
            role: 'user',
            content: message
        }
    ];

    const response = await generateResponse(messages);

    return response;
};