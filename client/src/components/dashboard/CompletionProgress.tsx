import { useId } from "react"

interface CompletionProgressProps {
  completionRate: number
  completedTasks: number
  totalTasks: number
}

export default function CompletionProgress({
  completionRate,
  completedTasks,
  totalTasks,
}: CompletionProgressProps) {
  const gradientId = useId()

  const percentage = Math.min(
    100,
    Math.max(0, completionRate)
  )

  const radius = 85
  const circumference = 2 * Math.PI * radius

  const strokeOffset =
    circumference - (percentage / 100) * circumference

  return (
    <div className="glass-panel flex min-h-72
  flex-col p-5">

      <h2 className="text-lg font-semibold">
        Overall Completion
      </h2>

      <div className="flex flex-1 flex-col
  items-center justify-center gap-2 py-2">

        <div
          className="relative size-52"
          role="progressbar"
          aria-label="Task completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
        >
          <svg
            viewBox="0 0 220 220"
            className="size-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={gradientId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="#A855F7"
                />
                <stop
                  offset="100%"
                  stopColor="#6366F1"
                />
              </linearGradient>
            </defs>

            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="18"
              className="text-violet-500/15
                dark:text-white/10"
            />

            {percentage > 0 && (
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="18"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                transform="rotate(-90 110 110)"
                className="transition-[stroke-dashoffset]
                  duration-700 ease-out
                  motion-reduce:transition-none"
              />
            )}

          </svg>

          <div className="absolute inset-0 flex
            items-center justify-center">

            <span className="text-4xl font-bold
              tracking-tight">
              {percentage}%
            </span>

          </div>
        </div>

        <div className="text-center">
          <p className="text-base font-medium">
            {completedTasks} of {totalTasks} tasks completed
          </p>

          <p className="mt-1 text-sm italic
            text-muted-foreground">
            {totalTasks === 0
              ? "Create a task to get started!"
              : percentage === 100
                ? "Excellent work!"
                : "Keep up the progress!"}
          </p>
        </div>

      </div>
    </div>
  )
}