import { chatWithAI } from '../services/aiService.js';

export const chat = async (req, res) => {
    try {
        const { message, history = [] } = req.body ?? {};

        if (typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: 'A valid message is required'
            });
        }

        if (message.length > 1000) {
            return res.status(400).json({
                success: false,
                message: 'Message cannot exceed 1000 characters'
            });
        }

        if (!Array.isArray(history) || history.length > 6) {
    return res.status(400).json({
        success: false,
        message: 'History must contain at most 6 messages'
    });
}

const isValidHistory = history.every(item =>
    item &&
    ['user', 'assistant'].includes(item.role) &&
    typeof item.content === 'string' &&
    item.content.trim().length > 0 &&
    item.content.length <= 6000
);

if (!isValidHistory) {
    return res.status(400).json({
        success: false,
        message: 'Invalid conversation history'
    });
}

const sanitizedHistory = history.map(item => ({
    role: item.role,
    content: item.content.trim()
}));

        const response = await chatWithAI(
    req.user.id,
    message.trim(),
    sanitizedHistory
);

        if (!response.trim()) {
            return res.status(502).json({
                success: false,
                message: 'AI assistant returned an empty response'
            });
        }

        return res.status(200).json({
            success: true,
            data: {
                response
            }
        });

    } catch (error) {
        if (error.status === 429) {
            return res.status(429).json({
                success: false,
                message: 'AI usage limit reached. Please try again later.'
            });
        }

        console.error('AI chat failed:', error.name);

        return res.status(500).json({
            success: false,
            message: 'Unable to generate AI response'
        });
    }
};