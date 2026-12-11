const activeUsers = new Map();

export const hasActiveAIRequest = (userId) => {
    return activeUsers.has(String(userId));
};

export const preventConcurrentRequests = (req, res, next) => {
    const userId = String(req.user.id);

    if (activeUsers.has(userId)) {
        return res.status(429).json({
            success: false,
            message: 'An AI response is already being generated.'
        });
    }

    const requestToken = Symbol();

    activeUsers.set(userId, requestToken);

    const release = () => {
        if (activeUsers.get(userId) === requestToken) {
            activeUsers.delete(userId);
        }
    };

    res.once('finish', release);
    res.once('close', release);

    next();
};