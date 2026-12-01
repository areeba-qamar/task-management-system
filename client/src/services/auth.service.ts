import api from "@/services/api"

import type { ApiResponse } from "@/types/api.types"

import type {
  User,
  RegisterRequest,
  LoginRequest,
  LoginResponse,
} from "@/types/auth.types"

export const authService = {
  async register(data: RegisterRequest): Promise<User> {
    const response = await api.post<ApiResponse<User>>(
      "/auth/register",
      data
    )

    return response.data.data
  },

  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<ApiResponse<LoginResponse>>(
      "/auth/login",
      data
    )

    return response.data.data
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get<ApiResponse<User>>("/auth/me")

    return response.data.data
  },
}