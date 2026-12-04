import { useState } from "react"
import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import type { Project } from "@/types/project.types"

import type {
  Task,
  TaskStatus,
  TaskPriority,
  CreateTaskRequest,
} from "@/types/task.types"

interface TaskFormProps {
  projects: Project[]
  onSubmit: (data: CreateTaskRequest) => Promise<void>
  isSubmitting: boolean
  initialData?: Task
}

export default function TaskForm({
  projects,
  onSubmit,
  isSubmitting,
  initialData,
}: TaskFormProps) {
  const [title, setTitle] = useState(
    initialData?.title ?? ""
  )

  const [description, setDescription] = useState(
    initialData?.description ?? ""
  )

  const [project, setProject] = useState(
    initialData?.project ?? ""
  )

  const [status, setStatus] = useState<TaskStatus>(
    initialData?.status ?? "TODO"
  )

  const [priority, setPriority] = useState<TaskPriority>(
    initialData?.priority ?? "MEDIUM"
  )

  const [dueDate, setDueDate] = useState(
    initialData?.dueDate
      ? new Date(initialData.dueDate).toISOString().slice(0, 10)
      : ""
  )

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!title.trim() || !project) return

    await onSubmit({
      title: title.trim(),
      description: description.trim(),
      project,
      status,
      priority,
      dueDate: dueDate || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Task Title</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="project">Project</Label>
        <select
          id="project"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          className="w-full rounded-md border bg-background p-2 text-sm"
          required
          disabled={!!initialData}
        >
          <option value="">Select a project</option>

          {projects.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as TaskStatus)
            }
            className="w-full rounded-md border bg-background p-2 text-sm"
          >
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="priority">Priority</Label>
          <select
            id="priority"
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as TaskPriority)
            }
            className="w-full rounded-md border bg-background p-2 text-sm"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dueDate">Due Date</Label>
        <Input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting || !title.trim() || !project}
      >
        {isSubmitting
          ? "Saving..."
          : initialData
            ? "Save Changes"
            : "Create Task"}
      </Button>
    </form>
  )
}