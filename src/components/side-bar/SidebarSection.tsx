"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"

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

    return (
        <Accordion type="multiple" className="w-full px-1">
            <AccordionItem value={`section-${label}`}>
                <AccordionTrigger className="px-2 text-sm font-semibold uppercase">
                    {label}
                </AccordionTrigger>
                <AccordionContent>
                    <SidebarMenu className="pl-1">
                        {items.map((item) => {
                            const Icon = item.icon
                            return (
                                <SidebarMenuItem key={item.url}>
                                    <SidebarMenuButton asChild>
                                        <a href={item.url} className="flex items-center gap-2 px-2 py-1.5 text-sm">
                                            {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
                                            <span>{item.title}</span>
                                        </a>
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
