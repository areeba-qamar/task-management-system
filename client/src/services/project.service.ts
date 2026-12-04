import api from "@/services/api"
import type { ApiResponse } from "@/types/api.types"
import type {
  Project,
  CreateProjectRequest,
  UpdateProjectRequest,
} from "@/types/project.types"

export const projectService = {
  async getAll(): Promise<Project[]> {
    const response = await api.get<ApiResponse<Project[]>>(
      "/projects"
    )
    return response.data.data
  },

  async getById(id: string): Promise<Project> {
    const response = await api.get<ApiResponse<Project>>(
      `/projects/${id}`
    )
    return response.data.data
  },

  async create(data: CreateProjectRequest): Promise<Project> {
    const response = await api.post<ApiResponse<Project>>(
      "/projects",
      data
    )
    return response.data.data
  },

  async update(
    id: string,
    data: UpdateProjectRequest
  ): Promise<Project> {
    const response = await api.put<ApiResponse<Project>>(
      `/projects/${id}`,
      data
    )
    return response.data.data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/projects/${id}`)
  },
}