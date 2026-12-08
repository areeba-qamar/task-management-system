import { chatWithAI } from '../services/aiService.js';

export const chat = async (req, res) => {
    try {
        const { message } = req.body ?? {};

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

        const response = await chatWithAI(
            req.user.id,
            message.trim()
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