import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import {
    hasActiveAIRequest
} from "../middleware/aiConcurrency.js";

function createError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

export async function createConversation(userId) {
    return Conversation.create({
        owner: userId,
        title: "New Chat"
    });
}

export async function getConversations(userId) {
    return Conversation.find({
        owner: userId
    })
        .select("title createdAt updatedAt")
        .sort({ updatedAt: -1, _id: -1 })
        .lean();
}

export async function getConversationById(conversationId, userId) {
    if (!mongoose.isValidObjectId(conversationId)) {
        throw createError("Invalid conversation ID.", 400);
    }

    const conversation = await Conversation.findOne({
        _id: conversationId,
        owner: userId
    });

    if (!conversation) {
        throw createError("Conversation not found.", 404);
    }

    return conversation;
}

export async function getConversationMessages(conversationId, userId) {
    await getConversationById(conversationId, userId);

    return Message.find({
        conversation: conversationId
    })
        .select("role content createdAt")
        .sort({ createdAt: 1, _id: 1 })
        .lean();
}

export async function deleteConversation(conversationId, userId) {

    // NEW: Prevent deletion during AI streaming
    if (hasActiveAIRequest(userId)) {
        throw createError(
            "Stop the active AI response before deleting a conversation.",
            409
        );
    }

    await mongoose.connection.transaction(async session => {
        if (!mongoose.isValidObjectId(conversationId)) {
            throw createError("Invalid conversation ID.", 400);
        }

        const conversation = await Conversation.findOne({
            _id: conversationId,
            owner: userId
        }).session(session);

        if (!conversation) {
            throw createError("Conversation not found.", 404);
        }

        await Message.deleteMany({
            conversation: conversation._id
        }).session(session);

        await conversation.deleteOne({ session });
    });
}
export async function getRecentHistory(conversationId, userId) {
    await getConversationById(conversationId, userId);

    const messages = await Message.find({
        conversation: conversationId
    })
        .select("role content -_id")
        .sort({ createdAt: -1, _id: -1 })
        .limit(6)
        .lean();

    return messages.reverse().map(message => ({
        role: message.role,
        content: message.content.slice(0, 6000)
    }));
}
export async function saveMessage(
    conversationId,
    userId,
    role,
    content
) {
    let savedMessage;

    await mongoose.connection.transaction(async session => {
        const conversation = await Conversation.findOne({
            _id: conversationId,
            owner: userId
        }).session(session);

        if (!conversation) {
            throw createError("Conversation not found.", 404);
        }

        if (role === "user" && conversation.title === "New Chat") {
            const existingMessage = await Message.exists({
                conversation: conversationId,
                role: "user"
            }).session(session);

            if (!existingMessage) {
                conversation.title = content
                    .replace(/\s+/g, " ")
                    .trim()
                    .slice(0, 60);
            }
        }

        conversation.updatedAt = new Date();
        conversation.markModified("updatedAt");

        await conversation.save({ session });

        const messages = await Message.create(
            [{
                conversation: conversationId,
                role,
                content
            }],
            { session }
        );

        savedMessage = messages[0];
    });

    return savedMessage;
}