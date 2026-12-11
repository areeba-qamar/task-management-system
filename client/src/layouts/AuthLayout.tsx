import type { ReactNode } from "react"

import authBackground from "@/assets/auth-background.png"
import logo from "@/assets/logo.svg"
import Footer from "@/components/Footer"

interface AuthLayoutProps {
  children: ReactNode
  title: string
  description: string
}

export default function AuthLayout({
  children,
  title,
  description,
}: AuthLayoutProps) {
  return (
    <div
      className="relative flex min-h-dvh items-center justify-center
      bg-[#090E2D] bg-cover bg-center bg-no-repeat px-4 py-8"
      style={{ backgroundImage: `url(${authBackground})` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[#090E2D]/20" />

      <div className="relative z-10 flex w-full max-w-md
      flex-col items-center gap-6 text-white">

        {/* Application branding */}
        <div className="flex flex-col items-center gap-3 text-center">
          <img
            src={logo}
            alt="Task Management System logo"
            className="h-14 w-14"
          />

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Task Management System
          </h1>

          <p className="text-sm text-indigo-200">
            Organize smarter. Achieve more.
          </p>
        </div>

        {/* Glass authentication card */}
        <div className="w-full space-y-5 rounded-3xl
        border border-white/20 bg-white/10 p-6
        shadow-2xl backdrop-blur-xl sm:p-8">

          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-semibold">
              {title}
            </h2>

            <p className="text-sm text-indigo-200">
              {description}
            </p>
          </div>

          {children}
        </div>

        <Footer />
      </div>
    </div>
  )
}