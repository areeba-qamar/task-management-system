export const validateChatInput = (body) => {
    const { message, history = [] } = body ?? {};

    if (typeof message !== 'string' || !message.trim()) {
        return { error: 'A valid message is required' };
    }

    if (message.length > 1000) {
        return { error: 'Message cannot exceed 1000 characters' };
    }

    if (!Array.isArray(history) || history.length > 6) {
        return { error: 'History must contain at most 6 messages' };
    }

    const isValidHistory = history.every(item =>
        item &&
        ['user', 'assistant'].includes(item.role) &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0 &&
        item.content.length <= 6000
    );

    if (!isValidHistory) {
        return { error: 'Invalid conversation history' };
    }

    return {
        message: message.trim(),
        history: history.map(item => ({
            role: item.role,
            content: item.content.trim()
        }))
    };
};