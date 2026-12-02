import api from "@/services/api"
import type { ApiResponse } from "@/types/api.types"
import type { DashboardStats } from "@/types/dashboard.types"

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    const response = await api.get<ApiResponse<DashboardStats>>(
      "/dashboard/stats"
    )

    return response.data.data
  },
}