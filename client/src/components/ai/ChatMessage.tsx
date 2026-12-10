import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, UserRound } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/types/ai.types";

interface ChatMessageProps {
    message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
    const isUser = message.role === "user";

    return (
        <div
            className={`flex items-start gap-3 ${
                isUser ? "flex-row-reverse" : ""
            }`}
        >
            <div className="glass-panel flex size-9 shrink-0
    items-center justify-center rounded-full
    text-violet-700 dark:text-violet-300">
                {isUser ? <UserRound size={20} /> : <Bot size={20} />}
            </div>

            <div
                className={`min-w-0 max-w-[85%] rounded-2xl p-4 ${
    isUser
        ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg"
        : "glass-panel"
}`}
            >
                {isUser ? (
                    <p className="whitespace-pre-wrap break-words">
                        {message.content}
                    </p>
                ) : message.content ? (
                    <div className="space-y-3 break-words text-sm
                        [&_h1]:text-xl [&_h1]:font-bold
                        [&_h2]:text-lg [&_h2]:font-semibold
                        [&_h3]:font-semibold
                        [&_ul]:list-disc [&_ul]:pl-5
                        [&_ol]:list-decimal [&_ol]:pl-5
                        [&_li]:my-1
                        [&_pre]:overflow-x-auto
                        [&_pre]:rounded-md [&_pre]:bg-muted [&_pre]:p-3
                        [&_table]:w-full
                        [&_th]:border [&_th]:bg-muted [&_th]:p-2
                        [&_td]:border [&_td]:p-2
                        overflow-x-auto"
                    >
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            skipHtml
                            components={{
                                img: () => null,
                                a: ({ children }) => <span>{children}</span>
                            }}
                        >
                            {message.content}
                        </ReactMarkdown>
                    </div>
                ) : (
                    <p className="animate-pulse text-sm text-muted-foreground">
                        Generating response...
                    </p>
                )}
            </div>
        </div>
    );
}