import { NavLink } from "react-router-dom"
import { FiLayout } from "react-icons/fi"
import { navigationLinks } from "../module/teacher/constants/navigation"
import "../utils/styles/Sidebar.css"

type SidebarProps = {
    isOpen: boolean;
    onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    return (
        <>
            <button
                className={`sidebar-backdrop${isOpen ? " is-open" : ""}`}
                type="button"
                aria-label="Close navigation"
                tabIndex={isOpen ? 0 : -1}
                onClick={onClose}
            />

            <aside className={`sidebar${isOpen ? " is-open" : ""}`}>
                <div className="sidebar-brand">
                    <FiLayout aria-hidden="true" />
                    <span>Klaseta</span>
                </div>

                <nav className="sidebar-nav" aria-label="Dashboard navigation">
                    {navigationLinks.map(({ label, path, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === "/dashboard"}
                            className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
                            onClick={onClose}
                        >
                            <Icon aria-hidden="true" />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
}
