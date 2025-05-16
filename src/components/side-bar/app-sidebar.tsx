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
import { fetchSidebarMenu, MenuItem } from "@/services/menu_service"
import { iconMapper } from "@/utils/icon-mapper"
import { IconInnerShadowTop } from "@tabler/icons-react"
import { useEffect, useState } from "react"
import { SidebarSection } from "./SidebarSection"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuth()
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const menu = await fetchSidebarMenu()
        setMenuItems(menu)
      } catch (error) {
        console.error("Failed to fetch menu:", error)
      }
    }
    if (user) loadMenu()
  }, [user])

  const rootMenus = menuItems.filter((item) => item.parent_id === null)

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
        {rootMenus.map((root) => (
          <SidebarSection
            key={root.id}
            type="main"
            label={root.title}
            items={(root.children ?? []).map((child) => ({
              title: child.title,
              url: child.path,
              icon: iconMapper[child.icon as keyof typeof iconMapper] ?? undefined,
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
