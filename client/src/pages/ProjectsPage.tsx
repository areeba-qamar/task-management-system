import { useState, useEffect } from "react"
import { projectService } from "@/services/project.service"
import { getApiErrorMessage } from "@/lib/api-error"
import { Button } from "@/components/ui/button"
import { Plus, Pencil, Trash2 } from "lucide-react"
import ProjectForm from "@/components/projects/ProjectForm"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"

import type { 
  Project,
  CreateProjectRequest,
 } from "@/types/project.types"


 import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"


export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState("")
  const [editingProject, setEditingProject] =
  useState<Project | null>(null)
  const [deletingProject, setDeletingProject] =
  useState<Project | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState("")

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await projectService.getAll()
        setProjects(data)
      } catch (error) {
        setError(getApiErrorMessage(error))
      } finally {
        setIsLoading(false)
      }
    }

    void fetchProjects()
  }, [])

  if (isLoading) {
    return <p>Loading projects...</p>
  }

  if (error) {
    return <p className="text-destructive">{error}</p>
  }

  async function handleCreateProject(data: CreateProjectRequest) {
  setFormError("")
  setIsSubmitting(true)

  try {
    const newProject = await projectService.create(data)

    setProjects((previous) => [newProject, ...previous])

    setIsDialogOpen(false)
  } catch (error) {
    setFormError(getApiErrorMessage(error))
  } finally {
    setIsSubmitting(false)
  }
}

async function handleUpdateProject(data: CreateProjectRequest) {
  if (!editingProject) return

  setFormError("")
  setIsSubmitting(true)

  try {
    const updatedProject = await projectService.update(
      editingProject._id,
      data
    )

    setProjects((previous) =>
      previous.map((project) =>
        project._id === updatedProject._id
          ? updatedProject
          : project
      )
    )

    setIsDialogOpen(false)
    setEditingProject(null)
  } catch (error) {
    setFormError(getApiErrorMessage(error))
  } finally {
    setIsSubmitting(false)
  }
}

async function handleDeleteProject() {
  if (!deletingProject) return

  setDeleteError("")
  setIsDeleting(true)

  try {
    await projectService.delete(deletingProject._id)

    setProjects((previous) =>
      previous.filter(
        (project) => project._id !== deletingProject._id
      )
    )

    setDeletingProject(null)
  } catch (error) {
    setDeleteError(getApiErrorMessage(error))
  } finally {
    setIsDeleting(false)
  }
}

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
  <h1 className="text-2xl font-bold">Projects</h1>

  <Dialog
  open={isDialogOpen}
  onOpenChange={(open) => {
    if (isSubmitting) return

    setIsDialogOpen(open)
    setFormError("")

    if (!open) {
      setEditingProject(null)
    }
  }}
>
  <DialogTrigger
    render={
    <Button
        variant="ghost"
        className="gradient-button interactive"
    />
}
    onClick={() => {
      setEditingProject(null)
      setFormError("")
    }}
  >
    <Plus size={18} />
    Create Project
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>
        {editingProject ? "Edit Project" : "Create Project"}
      </DialogTitle>

      <DialogDescription>
        {editingProject
          ? "Update your project details."
          : "Add a new project to organize your tasks."}
      </DialogDescription>
    </DialogHeader>

    {formError && (
      <p role="alert" className="text-sm text-destructive">
        {formError}
      </p>
    )}

    {isDialogOpen && (
      <ProjectForm
        key={editingProject?._id ?? "create"}
        initialData={editingProject ?? undefined}
        onSubmit={
          editingProject
            ? handleUpdateProject
            : handleCreateProject
        }
        isSubmitting={isSubmitting}
      />
    )}
  </DialogContent>
</Dialog>
</div>

      {projects.length === 0 ? (
        <p className="text-muted-foreground">
          No projects available. Create your first project.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project._id}
              className="glass-panel interactive flex min-w-0
    flex-col break-words p-5"
            >
              <h2 className="text-lg font-semibold">
                {project.name}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {project.description || "No description"}
              </p>
<div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
    <Button
        variant="ghost"
        size="sm"
        className="glass-button interactive"
        onClick={() => {
            setEditingProject(project)
            setFormError("")
            setIsDialogOpen(true)
        }}
    >
        <Pencil size={16} />
        Edit
    </Button>

    <Button
        variant="ghost"
        size="sm"
        className="glass-danger-button interactive"
        onClick={() => {
            setDeletingProject(project)
            setDeleteError("")
        }}
    >
                <Trash2 size={16} />
        Delete
    </Button>
</div>
</div>
         ))}
       </div>
     )}

    <AlertDialog
  open={deletingProject !== null}
  onOpenChange={(open) => {
    if (!open && !isDeleting) {
      setDeletingProject(null)
      setDeleteError("")
    }
  }}
>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>
        Delete Project?
      </AlertDialogTitle>

      <AlertDialogDescription>
        Are you sure you want to delete "
        {deletingProject?.name}"?
        All associated tasks will also be deleted.
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>

    {deleteError && (
      <p role="alert" className="text-sm text-destructive">
        {deleteError}
      </p>
    )}

    <AlertDialogFooter>
      <AlertDialogCancel disabled={isDeleting}>
        Cancel
      </AlertDialogCancel>

      <Button
        variant="destructive"
        onClick={handleDeleteProject}
        disabled={isDeleting}
      >
        {isDeleting ? "Deleting..." : "Delete Project"}
      </Button>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
    </div>
  )
}