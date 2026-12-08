import { useEffect, useRef, useState } from "react";
import { aiService } from "@/services/ai.service";
import type { ChatMessage } from "@/types/ai.types";

export function useAIChat() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isStreaming, setIsStreaming] = useState(false);
    const [error, setError] = useState("");

    const abortControllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        return () => {
            abortControllerRef.current?.abort();
            abortControllerRef.current = null;
        };
    }, []);

    const sendMessage = async (content: string) => {
        const message = content.trim();

        if (!message || abortControllerRef.current) return;

        if (message.length > 1000) {
            setError("Message cannot exceed 1000 characters.");
            return;
        }

        const history = messages
            .filter(item => item.content.trim())
            .slice(-6)
            .map(item => ({
                role: item.role,
                content: item.content.slice(0, 6000)
            }));

        const controller = new AbortController();
        abortControllerRef.current = controller;

        setError("");
        setIsStreaming(true);

        setMessages(previous => [
            ...previous,
            { role: "user", content: message },
            { role: "assistant", content: "" }
        ]);

        try {
            await aiService.streamChat(
                { message, history },
                (chunk) => {
                    if (
                        controller.signal.aborted ||
                        abortControllerRef.current !== controller
                    ) return;

                    setMessages(previous => {
                        const updated = [...previous];
                        const lastIndex = updated.length - 1;

                        updated[lastIndex] = {
                            ...updated[lastIndex],
                            content: updated[lastIndex].content + chunk
                        };

                        return updated;
                    });
                },
                controller.signal
            );
        } catch (err) {
            if (
                !controller.signal.aborted &&
                abortControllerRef.current === controller
            ) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to generate response."
                );
            }
        } finally {
            if (abortControllerRef.current === controller) {
                abortControllerRef.current = null;
                setIsStreaming(false);

                setMessages(previous =>
                    previous.filter(item => item.content.trim())
                );
            }
        }
    };

    const stopGenerating = () => {
        abortControllerRef.current?.abort();
    };

    const clearChat = () => {
        abortControllerRef.current?.abort();
        abortControllerRef.current = null;

        setMessages([]);
        setError("");
        setIsStreaming(false);
    };

    return {
        messages,
        isStreaming,
        error,
        sendMessage,
        stopGenerating,
        clearChat
    };
}