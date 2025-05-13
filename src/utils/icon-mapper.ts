import {
    IconBell,
    IconDashboard,
    IconDatabase,
    IconFile,
    IconFolder,
    IconHelp,
    IconHome,
    IconSearch,
    IconSettings,
    IconUser,
    IconUsers,
} from "@tabler/icons-react"

export const iconMapper = {
    dashboard: IconDashboard,
    database: IconDatabase,
    settings: IconSettings,
    help: IconHelp,
    user: IconUser,
    users: IconUsers,
    search: IconSearch,
    file: IconFile,
    folder: IconFolder,
    bell: IconBell,
    home: IconHome,
    // เพิ่มได้เรื่อย ๆ
} as const

export type IconName = keyof typeof iconMapper
