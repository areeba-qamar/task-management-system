import { useState } from "react"
import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import type {
  Project,
  CreateProjectRequest,
} from "@/types/project.types"

interface ProjectFormProps {
  onSubmit: (data: CreateProjectRequest) => Promise<void>
  isSubmitting: boolean
  initialData?: Project
}

export default function ProjectForm({
  onSubmit,
  isSubmitting,
  initialData,

}: ProjectFormProps) {
  const [name, setName] = useState(initialData?.name ?? "")
  const [description, setDescription] = useState(
    initialData?.description ?? ""
  )
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim()) return

    await onSubmit({
      name: name.trim(),
      description: description.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Project Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter project name"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter project description"
        />
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting || !name.trim()}
      >
        {isSubmitting
    ? "Saving..."
    : initialData
      ? "Save Changes"
      : "Create Project"}
      </Button>
    </form>
  )
}