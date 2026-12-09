export type ChatRole = "user" | "assistant";

export interface ChatMessage {
    role: ChatRole;
    content: string;
}

export interface ChatRequest {
    message: string;
    history?: ChatMessage[];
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