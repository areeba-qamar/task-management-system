import { useState, useEffect } from "react"
import { dashboardService } from "@/services/dashboard.service"
import type { DashboardStats } from "@/types/dashboard.types"
import { getApiErrorMessage } from "@/lib/api-error"

import StatCard from "@/components/dashboard/StatCard"
import {
  FolderKanban,
  ListTodo,
  CircleCheck,
  ClockAlert,
} from "lucide-react"

import TaskStatusChart from "@/components/dashboard/TaskStatusChart"
import CompletionProgress from "@/components/dashboard/CompletionProgress"

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchStats() {
      try {
        const data = await dashboardService.getStats()
        setStats(data)
      } catch (error) {
        setError(getApiErrorMessage(error))
      } finally {
        setIsLoading(false)
      }
    }

    void fetchStats()
  }, [])

  if (isLoading) {
    return <p>Loading dashboard...</p>
  }

  if (error) {
    return <p className="text-destructive">{error}</p>
  }

  if (!stats) {
  return <p>No dashboard data available.</p>
}

return (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Dashboard</h1>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Projects"
        value={stats.totalProjects}
        icon={FolderKanban}
      />

      <StatCard
        title="Total Tasks"
        value={stats.totalTasks}
        icon={ListTodo}
      />

      <StatCard
        title="Completed Tasks"
        value={stats.completedTasks}
        icon={CircleCheck}
      />

      <StatCard
        title="Overdue Tasks"
        value={stats.overdueTasks}
        icon={ClockAlert}
      />
    </div>
    <div className="grid gap-4 lg:grid-cols-2">
  <TaskStatusChart
    pending={stats.pendingTasks}
    inProgress={stats.inProgressTasks}
    completed={stats.completedTasks}
  />

  <CompletionProgress
    completionRate={stats.completionRate}
  />
</div>
  </div>
)
}

//useState manages data, whereas useEffect handles side effects such as API calls.