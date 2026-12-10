import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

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