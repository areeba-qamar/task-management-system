import { Menu, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import ThemeSwitcher from "@/components/layout/ThemeSwitcher";

import logo from "@/assets/logo.svg";
import logoutIcon from "@/assets/icons/logout.svg";

interface HeaderProps {
  onMenuClick: () => void;
  isSidebarOpen: boolean;
}

export default function Header({ onMenuClick, isSidebarOpen }: HeaderProps) {
  const { user, logout } = useAuth();

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase() || "U";

  return (
    <header
      className="glass-panel sticky top-4 z-30
    mx-4 mt-4 flex h-16 shrink-0
    items-center justify-between gap-3
    px-4 sm:px-6"
    >
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle navigation"
          aria-controls="app-sidebar"
          aria-expanded={isSidebarOpen}
          className="interactive rounded-xl p-2
            hover:bg-muted lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div
          className="flex size-10 shrink-0
          items-center justify-center rounded-xl
          bg-violet-500/10"
        >
          <img src={logo} alt="" className="size-7" />
        </div>

        <h1
          className="hidden text-lg font-bold
          tracking-tight sm:block"
        >
          Task Management System
        </h1>

        <h1 className="text-sm font-bold sm:hidden">Task Management</h1>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <ThemeSwitcher />

        <details className="group relative">
          <summary
            className="interactive flex cursor-pointer
              list-none items-center gap-2 rounded-full
              border border-border/50 p-1 pr-2
              hover:bg-muted
              [&::-webkit-details-marker]:hidden"
          >
            <div
              className="flex size-9 shrink-0
              items-center justify-center rounded-full
              bg-violet-500/15 text-sm font-semibold
              text-violet-700 dark:text-violet-300"
            >
              {initials}
            </div>

            <span
              className="hidden max-w-32 truncate
              text-sm font-medium md:block"
            >
              {user?.name}
            </span>

            <ChevronDown
              size={16}
              className="text-muted-foreground
                transition-transform
                group-open:rotate-180
                motion-reduce:transition-none"
            />
          </summary>

          <div
            className="absolute right-0 top-full mt-3
            w-64 max-w-[calc(100vw-2rem)] rounded-2xl
            border border-border bg-popover p-3
            text-popover-foreground shadow-xl"
          >
            <div className="px-2 py-2">
              <p className="break-words text-sm font-semibold">{user?.name}</p>

              <p
                className="mt-1 break-all text-xs
                text-muted-foreground"
              >
                {user?.email}
              </p>
            </div>

            <div className="my-2 border-t border-border/60" />

            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center gap-3
                rounded-xl px-3 py-2.5 text-left text-sm
                font-medium text-red-600 transition-colors
                hover:bg-red-500/10 dark:text-red-400"
            >
              <img src={logoutIcon} alt="" className="size-5" />
              Sign out
            </button>
          </div>
        </details>
      </div>
    </header>
  );
}
