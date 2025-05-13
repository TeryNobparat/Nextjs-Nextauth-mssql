import api from "@/lib/axios-client"

export interface PageItem {
    id: string
    name: string
    path: string
    roles: string[]
}

export const PageService = {
    async getAll(): Promise<PageItem[]> {
        const res = await api.get("/api/v1/pages")
        return res.data
    },

    async create(data: { name: string; path: string; roles?: string[] }): Promise<PageItem> {
        const res = await api.post("/api/v1/pages", data)
        return res.data
    },

    async updateRoles(pageId: string, roles: string[]): Promise<void> {
        await api.put(`/api/v1/pages/${pageId}/roles`, { roles })
    },

    async delete(pageId: string): Promise<void> {
        await api.delete(`/api/v1/pages/${pageId}`)
    },
}
