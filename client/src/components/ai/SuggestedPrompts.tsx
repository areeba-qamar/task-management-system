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
        <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
            {prompts.map(prompt => (
                <button
                    key={prompt.title}
                    type="button"
                    onClick={() => onSelect(prompt.message)}
                    className="flex flex-col items-start gap-3 rounded-xl border bg-card p-4 text-left transition-colors hover:bg-muted"
                >
                    <prompt.icon size={22} />
                    <span className="text-sm font-medium">
                        {prompt.title}
                    </span>
                </button>
            ))}
        </div>
    );
}