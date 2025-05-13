"use client"

import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { type Icon } from "@tabler/icons-react"

export type SidebarItem = {
    title: string
    url: string
    icon?: Icon
}

export function SidebarSection({
    type,
    label,
    items,
}: {
    type: "main" | "documents" | "secondary"
    label?: string
    items: SidebarItem[]
}) {
    return (
        <SidebarGroup className={type === "secondary" ? "mt-auto" : ""}>
            {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
            <SidebarGroupContent>
                <SidebarMenu>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton asChild>
                                <a href={item.url} className="flex items-center gap-2">
                                    {item.icon && <item.icon className="size-4" />}
                                    <span>{item.title}</span>
                                </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}
