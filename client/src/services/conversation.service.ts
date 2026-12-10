import api from "@/services/api";

import type {
    Conversation,
    ChatMessage
} from "@/types/ai.types";

import type { ApiResponse } from "@/types/api.types";

export const conversationService = {

    async create(): Promise<Conversation> {
        const response = await api.post<ApiResponse<Conversation>>(
            "/conversations"
        );

        return response.data.data;
    },

    async getAll(): Promise<Conversation[]> {
        const response = await api.get<ApiResponse<Conversation[]>>(
            "/conversations"
        );

        return response.data.data;
    },

    async getMessages(
        conversationId: string
    ): Promise<ChatMessage[]> {
        const response = await api.get<ApiResponse<ChatMessage[]>>(
            `/conversations/${conversationId}/messages`
        );

        return response.data.data;
    },

    async delete(conversationId: string): Promise<void> {
        await api.delete(`/conversations/${conversationId}`);
    }
};