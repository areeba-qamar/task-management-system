import { useEffect, useRef } from "react";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAIChat } from "@/hooks/useAIChat";
import { ChatMessage } from "@/components/ai/ChatMessage";
import { ChatInput } from "@/components/ai/ChatInput";
import { SuggestedPrompts } from "@/components/ai/SuggestedPrompts";

export default function AIAssistantPage() {
    const {
    messages,
    isLoading,
    isStreaming,
    error,
    sendMessage,
    stopGenerating,
    clearChat
} = useAIChat();

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "instant",
            block: "end"
        });
    }, [messages]);

    return (
        <div className="flex h-[calc(100dvh-9rem)] min-h-96 flex-col">
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold">
                        AI Assistant
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Your intelligent project and task management assistant.
                    </p>
                </div>

                <Button
    variant="ghost"
    onClick={clearChat}
    disabled={isStreaming || isLoading}
    className="glass-button interactive shrink-0"
>
    <Plus size={18} />
    New Chat
</Button>
            </div>

            <div className="min-h-0 min-w-0 flex-1
    overflow-y-auto px-3 py-2">
                {isLoading ? (
    <div className="flex min-h-full items-center justify-center">
        <p className="animate-pulse text-sm text-muted-foreground">
            Loading conversation...
        </p>
    </div>
) : messages.length === 0 ? (
                    <div className="flex min-h-full flex-col items-center
    justify-center gap-4 px-2 py-4">
                        <div className="glass-panel rounded-full p-4
    text-violet-700 dark:text-violet-300">
                            <Sparkles size={28} />
                        </div>

                        <div className="text-center">
                            <h2 className="text-2xl font-semibold">
                                How can I help you today?
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Get insights into your projects, tasks
                                and productivity.
                            </p>
                        </div>

                        <SuggestedPrompts
                            onSelect={message => void sendMessage(message)}
                        />
                    </div>
                ) : (
                    <div className="mx-auto max-w-2xl space-y-6 py-4">
                        {messages.map((message, index) => (
                            <ChatMessage
                                key={index}
                                message={message}
                            />
                        ))}

                        <div ref={messagesEndRef} />
                    </div>
                )}
            </div>

            <div className="mx-auto mt-3 w-full max-w-2xl shrink-0">
                {error && (
                    <div
                        role="alert"
                        className="mb-3 rounded-lg border border-destructive p-3 text-sm text-destructive"
                    >
                        {error}
                    </div>
                )}

                {!isLoading && (
    <ChatInput
        onSend={sendMessage}
        onStop={stopGenerating}
        isStreaming={isStreaming}
    />
)}

                <p className="mt-2 text-center text-xs text-muted-foreground">
                    AI-generated responses may contain mistakes.
                    Verify important information.
                </p>
            </div>
        </div>
    );
}