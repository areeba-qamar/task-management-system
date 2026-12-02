import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface TaskStatusChartProps {
  pending: number
  inProgress: number
  completed: number
}

export default function TaskStatusChart({
  pending,
  inProgress,
  completed,
}: TaskStatusChartProps) {
  const data = [
    { name: "Pending", value: pending, color: "#f59e0b" },
    { name: "In Progress", value: inProgress, color: "#3b82f6" },
    { name: "Completed", value: completed, color: "#22c55e" },
  ]

  const total = pending + inProgress + completed

  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">
        Task Status Overview
      </h2>

      {total === 0 ? (
        <div className="flex h-64 items-center justify-center text-muted-foreground">
          No tasks available yet.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}