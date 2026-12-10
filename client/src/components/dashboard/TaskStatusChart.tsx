import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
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
    {
      name: "Completed",
      value: completed,
      color: "#22C55E",
    },
    {
      name: "In Progress",
      value: inProgress,
      color: "#3B82F6",
    },
    {
      name: "Pending",
      value: pending,
      color: "#F59E0B",
    },
  ]

  const total = pending + inProgress + completed

  const chartData = data.filter(item => item.value > 0)

  return (
    <div className="glass-panel flex min-h-72
  flex-col p-5">

      <h2 className="text-lg font-semibold">
        Task Status Overview
      </h2>

      {total === 0 ? (
        <div className="flex flex-1 items-center
          justify-center text-sm text-muted-foreground">
          No tasks available yet.
        </div>
      ) : (
        <>
         <div className="relative flex min-h-48
  flex-1 items-center justify-center">

            <div className="h-52 w-full max-w-80">

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="65%"
                    outerRadius="90%"
                    startAngle={90}
                    endAngle={-270}
                    cornerRadius={10}
                    paddingAngle={chartData.length > 1 ? 3 : 0}
                    stroke="none"
                    animationDuration={800}
                  >
                    {chartData.map(entry => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                      color: "var(--foreground)",
                      boxShadow: "var(--glass-shadow)",
                    }}
                    itemStyle={{
                      color: "var(--foreground)",
                    }}
                  />

                </PieChart>
              </ResponsiveContainer>

            </div>

            <div className="pointer-events-none absolute
              inset-0 flex flex-col items-center justify-center">

              <span className="text-4xl font-bold">
                {total}
              </span>

              <span className="text-sm text-muted-foreground">
                Total tasks
              </span>

            </div>
          </div>

          <div className="mt-4 flex flex-wrap
            justify-center gap-x-5 gap-y-2">

            {data.map(item => (
              <div
                key={item.name}
                className="flex items-center gap-2"
              >
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <span className="text-xs font-medium
                  text-muted-foreground">
                  {item.name}
                </span>
              </div>
            ))}

          </div>
        </>
      )}
    </div>
  )
}