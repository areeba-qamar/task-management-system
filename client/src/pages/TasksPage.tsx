import { useEffect, useState } from "react";

import { taskService } from "@/services/task.service";
import { projectService } from "@/services/project.service";
import { getApiErrorMessage } from "@/lib/api-error";

import type {
  Task,
  CreateTaskRequest,
  TaskStatus,
  TaskPriority,
  TaskFilters,
} from "@/types/task.types";
import type { Project } from "@/types/project.types";

import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import TaskForm from "@/components/tasks/TaskForm";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [projectFilter, setProjectFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "">("");
  const [isFiltering, setIsFiltering] = useState(false);
  const [filterError, setFilterError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [tasksData, projectsData] = await Promise.all([
          taskService.getAll(),
          projectService.getAll(),
        ]);

        setTasks(tasksData);
        setProjects(projectsData);
      } catch (error) {
        setError(getApiErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    }

    void fetchData();
  }, []);

  function getProjectName(projectId: string) {
    return (
      projects.find((project) => project._id === projectId)?.name ??
      "Unknown Project"
    );
  }

  function matchesFilters(task: Task) {
    return (
      (!projectFilter || task.project === projectFilter) &&
      (!statusFilter || task.status === statusFilter) &&
      (!priorityFilter || task.priority === priorityFilter)
    );
  }

  async function handleCreateTask(data: CreateTaskRequest) {
    setFormError("");
    setIsSubmitting(true);

    try {
      const newTask = await taskService.create(data);

      setTasks((previous) =>
        matchesFilters(newTask) ? [newTask, ...previous] : previous,
      );
      setIsDialogOpen(false);
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdateTask(data: CreateTaskRequest) {
    if (!editingTask) return;

    setFormError("");
    setIsSubmitting(true);

    try {
      const updatedTask = await taskService.update(editingTask._id, {
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
        dueDate: data.dueDate || null,
      });

      setTasks((previous) =>
        previous
          .map((task) => (task._id === updatedTask._id ? updatedTask : task))
          .filter(matchesFilters),
      );

      setIsDialogOpen(false);
      setEditingTask(null);
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteTask() {
    if (!deletingTask) return;

    setDeleteError("");
    setIsDeleting(true);

    try {
      await taskService.delete(deletingTask._id);

      setTasks((previous) =>
        previous.filter((task) => task._id !== deletingTask._id),
      );

      setDeletingTask(null);
    } catch (error) {
      setDeleteError(getApiErrorMessage(error));
    } finally {
      setIsDeleting(false);
    }
  }

  async function fetchFilteredTasks(
    selectedProject: string,
    selectedStatus: TaskStatus | "",
    selectedPriority: TaskPriority | "",
  ) {
    setIsFiltering(true);
    setFilterError("");

    const filters: TaskFilters = {
      project: selectedProject || undefined,
      status: selectedStatus || undefined,
      priority: selectedPriority || undefined,
    };

    try {
      const data = await taskService.getAll(filters);

      setTasks(data);
      setProjectFilter(selectedProject);
      setStatusFilter(selectedStatus);
      setPriorityFilter(selectedPriority);
    } catch (error) {
      setFilterError(getApiErrorMessage(error));
    } finally {
      setIsFiltering(false);
    }
  }

  if (isLoading) return <p>Loading tasks...</p>;

  if (error) {
    return <p className="text-destructive">{error}</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tasks</h1>

        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            if (isSubmitting) return;

            setIsDialogOpen(open);
            setFormError("");

            if (!open) {
              setEditingTask(null);
            }
          }}
        >
          <DialogTrigger
            render={<Button />}
            disabled={projects.length === 0 || isFiltering}
            onClick={() => {
              setEditingTask(null);
              setFormError("");
            }}
          >
            <Plus size={18} />
            Create Task
          </DialogTrigger>

          <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingTask ? "Edit Task" : "Create Task"}
              </DialogTitle>

              <DialogDescription>
                {editingTask
                  ? "Update your task details."
                  : "Add a new task to your project."}
              </DialogDescription>
            </DialogHeader>

            {formError && (
              <p role="alert" className="text-sm text-destructive">
                {formError}
              </p>
            )}

            {isDialogOpen && (
              <TaskForm
                key={editingTask?._id ?? "create"}
                projects={projects}
                initialData={editingTask ?? undefined}
                onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                isSubmitting={isSubmitting}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
      {projects.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Create a project before adding tasks.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Filter by project"
          value={projectFilter}
          disabled={isFiltering}
          onChange={(e) =>
            void fetchFilteredTasks(
              e.target.value,
              statusFilter,
              priorityFilter,
            )
          }
          className="rounded-md border bg-background p-2 text-sm"
        >
          <option value="">All Projects</option>

          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          disabled={isFiltering}
          onChange={(e) =>
            void fetchFilteredTasks(
              projectFilter,
              e.target.value as TaskStatus | "",
              priorityFilter,
            )
          }
          className="rounded-md border bg-background p-2 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <select
          aria-label="Filter by priority"
          value={priorityFilter}
          disabled={isFiltering}
          onChange={(e) =>
            void fetchFilteredTasks(
              projectFilter,
              statusFilter,
              e.target.value as TaskPriority | "",
            )
          }
          className="rounded-md border bg-background p-2 text-sm"
        >
          <option value="">All Priorities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>

        <Button
          variant="outline"
          disabled={isFiltering}
          onClick={() => void fetchFilteredTasks("", "", "")}
        >
          Clear Filters
        </Button>
      </div>
      {isFiltering && (
        <p className="text-sm text-muted-foreground">Filtering tasks...</p>
      )}
      {filterError && (
        <p role="alert" className="text-sm text-destructive">
          {filterError}
        </p>
      )}{" "}
      {tasks.length === 0 ? (
        <p className="text-muted-foreground">
          {projectFilter || statusFilter || priorityFilter
            ? "No tasks match the selected filters."
            : "No tasks available. Create your first task."}
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="rounded-xl border bg-card p-5 space-y-3"
            >
              <h2 className="text-lg font-semibold">{task.title}</h2>

              <p className="text-sm text-muted-foreground">
                {task.description || "No description"}
              </p>

              <div className="space-y-1 text-sm">
                <p>Project: {getProjectName(task.project)}</p>
                <p>Status: {task.status.replaceAll("_", " ")}</p>
                <p>Priority: {task.priority}</p>
                <p>
                  Due Date:{" "}
                  {task.dueDate
                    ? new Date(task.dueDate).toISOString().slice(0, 10)
                    : "Not specified"}
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={isFiltering}
                  onClick={() => {
                    setEditingTask(task);
                    setFormError("");
                    setIsDialogOpen(true);
                  }}
                >
                  <Pencil size={16} />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="ml-2"
                  disabled={isFiltering}
                  onClick={() => {
                    setDeletingTask(task);
                    setDeleteError("");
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
        open={deletingTask !== null}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setDeletingTask(null);
            setDeleteError("");
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task?</AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to delete "{deletingTask?.title}"? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {deleteError && (
            <p role="alert" className="text-sm text-destructive">
              {deleteError}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>

            <Button
              variant="destructive"
              onClick={handleDeleteTask}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete Task"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
