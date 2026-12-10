import {
    ChartNoAxesColumn,
    ClockAlert,
    ListChecks,
    CalendarDays
} from "lucide-react";

const prompts = [
    {
        title: "Summarize my progress",
        message: "Summarize my current project and task progress.",
        icon: ChartNoAxesColumn
    },
    {
        title: "Review overdue tasks",
        message: "Which tasks are overdue and how should I handle them?",
        icon: ClockAlert
    },
    {
        title: "Prioritize my tasks",
        message: "Which tasks should I prioritize and why?",
        icon: ListChecks
    },
    {
        title: "Plan my workday",
        message: "Create a work plan for today based on my existing tasks.",
        icon: CalendarDays
    }
];

interface SuggestedPromptsProps {
    onSelect: (message: string) => void;
}

export function SuggestedPrompts({
    onSelect
}: SuggestedPromptsProps) {
    return (
        <div className="grid w-full min-w-0 max-w-2xl gap-3 sm:grid-cols-2">
            {prompts.map(prompt => (
                <button
                    key={prompt.title}
                    type="button"
                    onClick={() => onSelect(prompt.message)}
                    className="glass-panel interactive flex min-w-0
                        items-center gap-3 p-3 text-left
                        cursor-pointer hover:border-violet-400/50"
                >
                    <div className="flex size-10 shrink-0 items-center
                        justify-center rounded-xl bg-violet-500/15
                        text-violet-700 dark:text-violet-300">

                        <prompt.icon size={22} />

                    </div>

                    <span className="min-w-0 break-words text-sm font-medium">
                        {prompt.title}
                    </span>
                </button>
            ))}
        </div>
    );
}