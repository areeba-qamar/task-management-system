import { NavLink } from "react-router-dom";
import { X } from "lucide-react";

import dashboardIcon from "@/assets/icons/dashboard.svg";
import projectsIcon from "@/assets/icons/projects.svg";
import tasksIcon from "@/assets/icons/tasks.svg";
import aiAssistantIcon from "@/assets/icons/ai-assistant.svg";

const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: dashboardIcon,
  },
  {
    label: "Projects",
    path: "/projects",
    icon: projectsIcon,
  },
  {
    label: "Tasks",
    path: "/tasks",
    icon: tasksIcon,
  },
  {
    label: "AI Assistant",
    path: "/ai-assistant",
    icon: aiAssistantIcon,
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-x-0 bottom-0 top-20
  z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        id="app-sidebar"
        className={`glass-panel fixed bottom-4 left-4
    top-24 z-50 flex w-60 shrink-0 flex-col
    overflow-y-auto p-4 text-foreground
    transition-transform duration-300
    motion-reduce:transition-none
    lg:sticky lg:bottom-auto lg:left-auto
    lg:top-24 lg:z-20 lg:ml-4 lg:mt-4
    lg:h-[calc(100dvh-7rem)]
    lg:visible lg:translate-x-0 ${
      isOpen ? "visible translate-x-0" : "invisible -translate-x-[120%]"
    }`}
      >
        <div
          className="mb-5 flex items-center
          justify-between px-3"
        >
          <p
            className="text-xs font-semibold
            tracking-widest text-muted-foreground"
          >
            WORKSPACE
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-1
              hover:bg-muted lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex flex-col gap-3">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `interactive flex items-center gap-3
                rounded-2xl px-4 py-3.5
                text-sm font-medium ${
                  isActive
                    ? "gradient-button"
                    : "text-muted-foreground hover:bg-violet-500/10 hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    src={item.icon}
                    alt=""
                    className={`size-6 shrink-0 ${
                      isActive ? "brightness-0 invert" : ""
                    }`}
                  />

                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
