import { CircleUserRound } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"

export default function Header() {
  const { user } = useAuth()

  return (
    <header className="flex items-center justify-between border-b bg-background p-4">
      <h2 className="text-lg font-semibold">
        Task Management System
      </h2>

      <div className="flex items-center gap-3">
        <CircleUserRound size={32} />

        <div>
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-muted-foreground">
            {user?.email}
          </p>
        </div>
      </div>
    </header>
  )
}