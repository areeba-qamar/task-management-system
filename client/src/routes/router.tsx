import { createBrowserRouter, Navigate } from "react-router-dom"

import LoginPage from "@/pages/LoginPage"
import RegisterPage from "@/pages/RegisterPage"
import DashboardPage from "@/pages/DashboardPage"
import ProjectsPage from "@/pages/ProjectsPage"
import TasksPage from "@/pages/TasksPage"
import NotFoundPage from "@/pages/NotFoundPage"

import ProtectedRoute from "@/routes/ProtectedRoute"
import PublicRoute from "@/routes/PublicRoute"

import AppLayout from "@/layouts/AppLayout"

import AIAssistantPage from "@/pages/AIAssistantPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
       {
        path: "/login",
        element: <LoginPage />,
     },
      {
       path: "/register",
       element: <RegisterPage />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
         element: <AppLayout />,  // App layout render sidebar and header (dashboar, projectspage, task page) this is called nested routing.
      children: [
             {path: "/dashboard",
    element: <DashboardPage />,
  },
  {
    path: "/projects",
    element: <ProjectsPage />,
  },
  {
    path: "/tasks",
    element: <TasksPage />,
  },
  {
    path: "/ai-assistant",
    element: <AIAssistantPage />
}

],
  },
],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
])