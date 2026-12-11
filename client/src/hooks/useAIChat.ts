import { useEffect, useRef, useState } from "react";

import { aiService } from "@/services/ai.service";
import { conversationService } from "@/services/conversation.service";
import { getApiErrorMessage } from "@/lib/api-error";

import type {
    ChatMessage,
    Conversation
} from "@/types/ai.types";

export function useAIChat() {

    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [conversations, setConversations] =
        useState<Conversation[]>([]);

    const [activeConversationId, setActiveConversationId] =
        useState<string | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [isStreaming, setIsStreaming] = useState(false);
    const [error, setError] = useState("");

    const abortControllerRef =
        useRef<AbortController | null>(null);

    const mountedRef = useRef(false);
    const busyRef = useRef(true);

    // Restore conversation history on page load

    useEffect(() => {
        let cancelled = false;

        mountedRef.current = true;
        busyRef.current = true;

        async function loadHistory() {
            try {
                const data = await conversationService.getAll();

                if (cancelled) return;

                setConversations(data);

                if (data.length > 0) {
                    const conversationId = data[0]._id;

                    const savedMessages =
                        await conversationService.getMessages(
                            conversationId
                        );

                    if (cancelled) return;

                    setActiveConversationId(conversationId);
                    setMessages(savedMessages);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(getApiErrorMessage(err));
                }
            } finally {
                if (!cancelled) {
                    busyRef.current = false;
                    setIsLoading(false);
                }
            }
        }

        void loadHistory();

        return () => {
            cancelled = true;
            mountedRef.current = false;

            abortControllerRef.current?.abort();
            abortControllerRef.current = null;
        };
    }, []);

    // Send and persist messages

    const sendMessage = async (content: string) => {
        const message = content.trim();

        if (!message || busyRef.current) return;

        if (message.length > 1000) {
            setError("Message cannot exceed 1000 characters.");
            return;
        }

        const controller = new AbortController();

        abortControllerRef.current = controller;
        busyRef.current = true;

        setError("");
        setIsStreaming(true);

        let conversationId = activeConversationId;

        const isCurrentRequest = () =>
            mountedRef.current &&
            abortControllerRef.current === controller;

        try {
            // Create a conversation only when the first message is sent

            if (!conversationId) {
                const conversation =
                    await conversationService.create();

                if (!isCurrentRequest()) return;

                conversationId = conversation._id;

                setActiveConversationId(conversationId);

                setConversations(previous => [
                    conversation,
                    ...previous
                ]);
            }

            controller.signal.throwIfAborted();

            setMessages(previous => [
                ...previous,
                { role: "user", content: message },
                { role: "assistant", content: "" }
            ]);

            await aiService.streamChat(
                {
                    message,
                    conversationId
                },
                (chunk) => {
                    if (
                        controller.signal.aborted ||
                        !isCurrentRequest()
                    ) return;

                    setMessages(previous => {
                        const updated = [...previous];
                        const lastIndex = updated.length - 1;

                        updated[lastIndex] = {
                            ...updated[lastIndex],
                            content:
                                updated[lastIndex].content + chunk
                        };

                        return updated;
                    });
                },
                controller.signal
            );

        } catch (err) {
            if (
                !controller.signal.aborted &&
                isCurrentRequest()
            ) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to generate response."
                );
            }

        } finally {
            if (isCurrentRequest()) {

                try {
                    if (
                        conversationId &&
                        !controller.signal.aborted
                    ) {
                        const savedMessages =
                            await conversationService.getMessages(
                                conversationId
                            );

                        if (isCurrentRequest()) {
                            setMessages(savedMessages);
                        }
                    }

                    const updatedConversations =
                        await conversationService.getAll();

                    if (isCurrentRequest()) {
                        setConversations(updatedConversations);
                    }

                } catch (err) {
                    if (isCurrentRequest()) {
                        setError(getApiErrorMessage(err));
                    }

                } finally {
                    if (isCurrentRequest()) {
                        abortControllerRef.current = null;
                        busyRef.current = false;

                        setIsStreaming(false);

                        setMessages(previous =>
                            previous.filter(
                                item => item.content.trim()
                            )
                        );
                    }
                }
            }
        }
    };

    // Load an existing conversation

    const selectConversation = async (
        conversationId: string
    ) => {
        if (busyRef.current) return;

        busyRef.current = true;

        setIsLoading(true);
        setError("");

        try {
            const savedMessages =
                await conversationService.getMessages(
                    conversationId
                );

            if (!mountedRef.current) return;

            setActiveConversationId(conversationId);
            setMessages(savedMessages);

        } catch (err) {
            if (mountedRef.current) {
                setError(getApiErrorMessage(err));
            }

        } finally {
            if (mountedRef.current) {
                busyRef.current = false;
                setIsLoading(false);
            }
        }
    };

    // Delete an existing conversation

    const deleteConversation = async (
        conversationId: string
    ) => {
        if (busyRef.current) return;

        busyRef.current = true;

        setIsLoading(true);
        setError("");

        try {
            await conversationService.delete(conversationId);

            if (!mountedRef.current) return;

            setConversations(previous =>
                previous.filter(
                    item => item._id !== conversationId
                )
            );

            if (activeConversationId === conversationId) {
                setActiveConversationId(null);
                setMessages([]);
            }

        } catch (err) {
            if (mountedRef.current) {
                setError(getApiErrorMessage(err));
            }

        } finally {
            if (mountedRef.current) {
                busyRef.current = false;
                setIsLoading(false);
            }
        }
    };

    const stopGenerating = () => {
        abortControllerRef.current?.abort();
    };

    // Start a new chat without deleting previous history

    const clearChat = () => {
        if (busyRef.current) return;

        setActiveConversationId(null);
        setMessages([]);
        setError("");
    };

    return {
        messages,
        conversations,
        activeConversationId,
        isLoading,
        isStreaming,
        error,
        sendMessage,
        selectConversation,
        deleteConversation,
        stopGenerating,
        clearChat
    };
}