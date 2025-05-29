"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarItem {
    title: string
    url: string
    icon?: React.ComponentType<{ className?: string }>
}

interface SidebarSectionProps {
    label: string
    type: "main" | "divider"
    items: SidebarItem[]
}

export function SidebarSection({ label, type, items }: SidebarSectionProps) {
    if (!items.length) return null
    const pathname = usePathname()

    return (
        <Accordion type="multiple" className="w-full px-1" defaultValue={[`section-${label}`]}>
            <AccordionItem value={`section-${label}`}>
                <AccordionTrigger className="px-2 text-sm font-semibold uppercase">
                    {label}
                </AccordionTrigger>
                <AccordionContent>
                    <SidebarMenu className="pl-1">
                        {items.map((item) => {
                            const Icon = item.icon
                            const isActive = pathname === item.url
                            return (
                                <SidebarMenuItem key={item.url}>
                                    <SidebarMenuButton asChild>
                                        <Link href={item.url} className={cn(
                                            "flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors",
                                            isActive
                                                ? "bg-muted font-semibold text-primary"
                                                : "hover:bg-muted/50 text-muted-foreground"
                                        )}
                                        >
                                            {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            )
                        })}
                    </SidebarMenu>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}
