import { useState } from "react";
import { ArrowUp, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatInputProps {
    onSend: (message: string) => Promise<void>;
    onStop: () => void;
    isStreaming: boolean;
}

export function ChatInput({
    onSend,
    onStop,
    isStreaming
}: ChatInputProps) {
    const [message, setMessage] = useState("");

    const handleSend = async () => {
        if (!message.trim() || isStreaming) return;

        const content = message.trim();

        setMessage("");
        await onSend(content);
    };

    return (
        <div className="glass-panel p-3">
            <Textarea
                value={message}
                onChange={event => setMessage(event.target.value)}
                placeholder="Ask about your projects and tasks..."
                maxLength={1000}
                disabled={isStreaming}
                className="min-h-12 max-h-32 resize-none
                    border-0 bg-transparent shadow-none
                    dark:bg-transparent"
                onKeyDown={event => {
                    if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                    ) {
                        event.preventDefault();
                        void handleSend();
                    }
                }}
            />

            <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                    {message.length}/1000
                </span>

                {isStreaming ? (
                    <Button
                        size="sm"
                        onClick={onStop}
                        variant="ghost"
                        className="glass-danger-button interactive"
                    >
                        <Square size={16} />
                        Stop
                    </Button>
                ) : (
                    <Button
                        size="sm"
                        variant="ghost"
                        className="gradient-button interactive"
                        onClick={() => void handleSend()}
                        disabled={!message.trim()}
                    >
                        <ArrowUp size={18} />
                        Send
                    </Button>
                )}
            </div>
        </div>
    );
}