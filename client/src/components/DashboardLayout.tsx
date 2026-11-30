import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"
import { FiMenu } from "react-icons/fi"
import { Sidebar } from "./Sidebar"
import "../utils/styles/DashboardLayout.css"

export function DashboardLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        if (!isSidebarOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsSidebarOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isSidebarOpen]);

    return (
        <div className="dashboard-layout">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="dashboard-main">
                <header className="dashboard-topbar">
                    <div className="dashboard-topbar-left">
                        <button
                            className="dashboard-menu-button"
                            type="button"
                            aria-label="Open navigation"
                            aria-expanded={isSidebarOpen}
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <FiMenu aria-hidden="true" />
                        </button>
                        <span className="dashboard-topbar-title">Dashboard</span>
                    </div>

                    <span className="dashboard-topbar-badge">
                        <span className="dashboard-topbar-dot" aria-hidden="true" />
                        Workspace
                    </span>
                </header>

                <main className="dashboard-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
