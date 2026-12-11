import * as conversationService from "../services/conversationService.js";

function handleError(res, error) {
    const statusCode = error.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? "Unable to process conversation request."
            : error.message
    });
}

export async function createConversation(req, res) {
    try {
        const conversation =
            await conversationService.createConversation(req.user.id);

        return res.status(201).json({
            success: true,
            data: conversation
        });
    } catch (error) {
        return handleError(res, error);
    }
}

export async function getConversations(req, res) {
    try {
        const conversations =
            await conversationService.getConversations(req.user.id);

        return res.status(200).json({
            success: true,
            count: conversations.length,
            data: conversations
        });
    } catch (error) {
        return handleError(res, error);
    }
}

export async function getMessages(req, res) {
    try {
        const messages =
            await conversationService.getConversationMessages(
                req.params.id,
                req.user.id
            );

        return res.status(200).json({
            success: true,
            count: messages.length,
            data: messages
        });
    } catch (error) {
        return handleError(res, error);
    }
}

export async function deleteConversation(req, res) {
    try {
        await conversationService.deleteConversation(
            req.params.id,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            message: "Conversation deleted successfully."
        });
    } catch (error) {
        return handleError(res, error);
    }
}