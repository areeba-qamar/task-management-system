import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  LogOut,
  Sparkles,
} from "lucide-react"
import { useAuth } from "@/hooks/useAuth"

const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Projects",
    path: "/projects",
    icon: FolderKanban,
  },
  {
    label: "Tasks",
    path: "/tasks",
    icon: ListTodo,
  },
  {
    label: "AI Assistant",
    path: "/ai-assistant",
    icon: Sparkles
}
]

export default function Sidebar() {
  const { logout } = useAuth()

  return (
  <aside className="flex w-64 shrink-0 flex-col border-r bg-card p-4">
    <h2 className="mb-8 text-xl font-bold">
      Task Management
    </h2>

    <nav className="flex flex-1 flex-col gap-2">
      {navigationItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-3 py-2 transition-colors ${
              isActive
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted"
            }`
          }
        >
          <item.icon size={20} />
          {item.label}
        </NavLink>
      ))}
    </nav>

    <button
      onClick={logout}
      className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-muted"
    >
      <LogOut size={20} />
      Logout
    </button>
  </aside>
)
}