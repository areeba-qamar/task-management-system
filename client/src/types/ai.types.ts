export type ChatRole = "user" | "assistant";

export interface ChatMessage {
    _id?: string;
    role: ChatRole;
    content: string;
    createdAt?: string;
}

export interface Conversation {
    _id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
}

export interface ChatRequest {
    message: string;
    conversationId: string;
}

export interface ChatResponse {
    response: string;
}

export type ChatStreamEvent =
    | {
        type: "chunk";
        content: string;
    }
    | {
        type: "done";
    }
    | {
        type: "error";
        message: string;
    };