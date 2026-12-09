const activeUsers = new Set();

export const preventConcurrentRequests = (req, res, next) => {
    const userId = req.user.id;

    if (activeUsers.has(userId)) {
        return res.status(429).json({
            success: false,
            message: 'An AI response is already being generated.'
        });
    }

    activeUsers.add(userId);

    const release = () => activeUsers.delete(userId);

    res.once('finish', release);
    res.once('close', release);

    next();
};