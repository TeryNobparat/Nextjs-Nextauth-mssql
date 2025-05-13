"use client"

import { NavUser } from "@/components/side-bar/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useAuth } from "@/context/AuthProvider"
import { fetchSidebarMenu } from "@/services/menu_service"
import { iconMapper } from "@/utils/icon-mapper"
import { IconInnerShadowTop } from "@tabler/icons-react"
import { useEffect, useState } from "react"
import { SidebarSection } from "./SidebarSection"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuth()
  const [sections, setSections] = useState<any[]>([])

  useEffect(() => {
    const loadMenu = async () => {
      if (!user?.access_token) return
      try {
        const menu = await fetchSidebarMenu(user.access_token)
        setSections(menu)
      } catch (error) {
        console.error("Failed to fetch menu:", error)
      }
    }
    loadMenu()
  }, [user])

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">FA Monitor</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {sections.map((section, index) => (
          <SidebarSection
            key={index}
            type={section.type}
            label={section.label}
            items={section.items.map((item: { iconName: keyof typeof iconMapper }) => ({
              ...item,
              icon: iconMapper[item.iconName],
            }))}
          />
        ))}
      </SidebarContent>
      <SidebarFooter>
        {user && (
          <NavUser
            user={{
              name: user.username,
              role: user.roles,
              avatar: "/avatars/default.png",
            }}
          />
        )}
      </SidebarFooter>
    </Sidebar>
  )
}
