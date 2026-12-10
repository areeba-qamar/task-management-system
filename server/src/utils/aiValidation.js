import mongoose from 'mongoose';

export const validateChatInput = (body) => {
    const { message, conversationId } = body ?? {};

    if (typeof message !== 'string' || !message.trim()) {
        return { error: 'A valid message is required' };
    }

    if (message.length > 1000) {
        return { error: 'Message cannot exceed 1000 characters' };
    }

    if (
        typeof conversationId !== 'string' ||
        !mongoose.isObjectIdOrHexString(conversationId)
    ) {
        return { error: 'A valid conversation ID is required' };
    }

    return {
        message: message.trim(),
        conversationId
    };
};