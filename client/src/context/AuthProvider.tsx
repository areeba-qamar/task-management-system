import { useEffect, useState } from "react"
import type { ReactNode } from "react"

import { AuthContext } from "@/context/auth-context"
import { authService } from "@/services/auth.service"
import { tokenStorage } from "@/lib/token"

import type {
  User,
  LoginRequest,
  RegisterRequest,
} from "@/types/auth.types"

export default function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function restoreSession() {
      try {
        const token = tokenStorage.get()

        if (token) {
          const currentUser = await authService.getCurrentUser()
          setUser(currentUser)
        }
      } catch {
        tokenStorage.remove()
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    void restoreSession()
  }, [])

  async function login(data: LoginRequest) {
    const response = await authService.login(data)

    tokenStorage.set(response.token)

    setUser({
      id: response.id,
      name: response.name,
      email: response.email,
    })
  }

  async function register(data: RegisterRequest) {
    await authService.register(data)
  }

  function logout() {
    tokenStorage.remove()
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}