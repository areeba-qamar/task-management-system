import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Footer from "@/components/Footer";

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

                <main className="flex min-w-0 flex-1 flex-col p-4 lg:pl-6">
    <div className="flex-1">
        <Outlet />
    </div>

    <div className="mt-6">
        <Footer />
    </div>
</main>

            </div>

        </div>
    );
}