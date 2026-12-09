export const estimateTokens = (text) => {
    return Math.ceil(
        Buffer.byteLength(text, 'utf8') / 3
    );
};

export const estimateMessageTokens = (messages) => {
    return messages.reduce((total, message) => {
        return total
            + estimateTokens(message.content)
            + 10;
    }, 10);
};