import api from "@/lib/axios-client"

export interface MenuItem {
    id: string
    title: string
    path: string
    icon: string
    order_index: number
    children: MenuItem[]
    is_active?: boolean
    parent_id?: string | null
}

export async function fetchSidebarMenu(): Promise<MenuItem[]> {
    const res = await api.get("/api/v1/pages/my")
    return res.data
}
