import api from "@/services/api"

import type { ApiResponse } from "@/types/api.types"

import type {
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  TaskFilters,
} from "@/types/task.types"

export const taskService = {
  async getAll(filters?: TaskFilters): Promise<Task[]> {
    const response = await api.get<ApiResponse<Task[]>>(
      "/tasks",
      { params: filters }
    )

    return response.data.data
  },

  async getById(id: string): Promise<Task> {
    const response = await api.get<ApiResponse<Task>>(
      `/tasks/${id}`
    )

    return response.data.data
  },

  async create(data: CreateTaskRequest): Promise<Task> {
    const response = await api.post<ApiResponse<Task>>(
      "/tasks",
      data
    )

    return response.data.data
  },

  async update(
    id: string,
    data: UpdateTaskRequest
  ): Promise<Task> {
    const response = await api.put<ApiResponse<Task>>(
      `/tasks/${id}`,
      data
    )

    return response.data.data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/tasks/${id}`)
  },
}