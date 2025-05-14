import api from "@/lib/axios-client"

export interface PageItem {
    id: string
    title: string
    path: string
    icon?: string
    roles: string[]
    parent_id?: string | null
    order_index?: number
    is_active?: boolean
}

export const PageService = {
    async getAll(): Promise<PageItem[]> {
        const res = await api.get("/api/v1/pages/all")
        return res.data
    },

    async create(data: {
        title: string
        path: string
        icon?: string
        parent_id?: string | null
        order_index?: number
        is_active?: boolean
    }): Promise<PageItem> {
        const res = await api.post("/api/v1/pages/page-add", data)
        return res.data
    },

    async updateRoles(pageId: string, roles: string[]): Promise<void> {
        await api.post(`/api/v1/pages/${pageId}/assign-roles`, roles)
    },

    async delete(pageId: string): Promise<void> {
        await api.delete(`/api/v1/pages/${pageId}`)
    },
    async updateStatus(pageId: string, isActive: boolean): Promise<void> {
        await api.put(`/api/v1/pages/${pageId}/is-active?is_active=${isActive}`)
    },
}
