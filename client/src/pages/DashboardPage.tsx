import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"

export default function DashboardPage() {
  const { user, logout } = useAuth()

  return (
    <div className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <p>Welcome, {user?.name}!</p>

      <p className="text-muted-foreground">
        {user?.email}
      </p>

      <Button onClick={logout}>
        Logout
      </Button>
    </div>
  )
}