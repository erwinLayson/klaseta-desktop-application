import type { IconType } from "react-icons"
import { FiClock, FiGrid, FiSettings, FiBookOpen } from "react-icons/fi"

export type NavigationLink = {
    label: string;
    path: string;
    icon: IconType;
}

export const navigationLinks: NavigationLink[] = [
    {
        label: "Dashboard",
        path: "/teacher/dashboard",
        icon: FiGrid
    },
    {
        label: "Classes",
        path: "/teacher/classes",
        icon: FiBookOpen
    },
    {
        label: "History",
        path: "/teacher/history",
        icon: FiClock
    },
    {
        label: "Settings",
        path: "/teacher/settings",
        icon: FiSettings
    }
]
