export type TaskStatus = "TODO" | "IN_PROGRESS" | "COMPLETED"

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH"

export interface Task {
  _id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string | null
  project: string
  owner: string
  createdAt: string
  updatedAt: string
}

export interface CreateTaskRequest {
  title: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  dueDate?: string
  project: string
}

export interface UpdateTaskRequest {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  dueDate?: string | null   //Union types (|) restrict values to specific options, similar to our backend enums.
}

export interface TaskFilters {
  project?: string
  status?: TaskStatus
  priority?: TaskPriority
}