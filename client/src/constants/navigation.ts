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
        path: "/dashboard",
        icon: FiGrid
    },
    {
        label: "Classes",
        path: "/dashboard/classes",
        icon: FiBookOpen
    },
    {
        label: "History",
        path: "/dashboard/history",
        icon: FiClock
    },
    {
        label: "Settings",
        path: "/dashboard/settings",
        icon: FiSettings
    }
]
