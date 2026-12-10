import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function AppLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsSidebarOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div className="app-background flex min-h-dvh flex-col">

            <Header
                isSidebarOpen={isSidebarOpen}
                onMenuClick={() =>
                    setIsSidebarOpen(previous => !previous)
                }
            />

            <div className="flex min-w-0 flex-1 items-start">

                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                />

                <main className="min-w-0 flex-1 p-4 lg:pl-6">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}