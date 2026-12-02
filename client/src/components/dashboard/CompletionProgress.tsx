interface CompletionProgressProps {
  completionRate: number
}

export default function CompletionProgress({
  completionRate,
}: CompletionProgressProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">
        Overall Completion
      </h2>

      <p className="mb-4 text-3xl font-bold">
        {completionRate}%
      </p>

      <div className="h-3 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-green-500"
          style={{ width: `${completionRate}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        Percentage of tasks completed
      </p>
    </div>
  )
}