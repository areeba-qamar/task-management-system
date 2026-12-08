import { tokenStorage } from "@/lib/token";
import type {
    ChatRequest,
    ChatStreamEvent
} from "@/types/ai.types";

export const aiService = {
    async streamChat(
        data: ChatRequest,
        onChunk: (content: string) => void,
        signal?: AbortSignal
    ): Promise<void> {
        const token = tokenStorage.get();

        if (!token) {
            throw new Error("Authentication is required.");
        }

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/ai/chat/stream`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "text/event-stream",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(data),
                signal
            }
        );

        if (!response.ok) {
            const error = await response.json().catch(() => null);

            throw new Error(
                error?.message || "Unable to connect to AI assistant."
            );
        }

        if (!response.body) {
            throw new Error("Streaming response is unavailable.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        let buffer = "";
        let completed = false;

        try {
            while (true) {
                const { done, value } = await reader.read();

                if (done) break;

                buffer += decoder.decode(value, { stream: true });

                const events = buffer.split("\n\n");

                buffer = events.pop() ?? "";

                for (const event of events) {
                    if (!event.startsWith("data: ")) continue;

                    const payload: ChatStreamEvent = JSON.parse(
                        event.slice(6)
                    );

                    switch (payload.type) {
                        case "chunk":
                            onChunk(payload.content);
                            break;

                        case "done":
                            completed = true;
                            return;

                        case "error":
                            throw new Error(payload.message);
                    }
                }
            }

            if (!completed) {
                throw new Error("AI response was interrupted.");
            }
        } finally {
            await reader.cancel().catch(() => {});
            reader.releaseLock();
        }
    }
};