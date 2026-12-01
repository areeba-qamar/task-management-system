import axios from "axios"
import type { ApiError } from "@/types/api.types"

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiError>(error)) {
    return (
      error.response?.data?.message ||
      "Unable to complete the request. Please try again."
    )
  }

  return "Something went wrong. Please try again."
}