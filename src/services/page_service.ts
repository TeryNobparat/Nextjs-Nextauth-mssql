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

export interface PageItemByRole {
    role_id: string
    pages: Array<string | { id: string; title?: string; path?: string }> // Support both formats
}

export interface CreatePageData {
    title: string
    path: string
    icon?: string
    parent_id?: string | null
    order_index?: number
    is_active?: boolean
}

export const PageService = {
    async getAll(): Promise<PageItem[]> {
        try {
            const res = await api.get("/api/v1/pages/all")
            return Array.isArray(res.data) ? res.data : []
        } catch (error) {
            console.error('Failed to fetch all pages:', error)
            throw new Error('Failed to fetch pages')
        }
    },

    async create(data: CreatePageData): Promise<PageItem> {
        try {
            const res = await api.post("/api/v1/pages/page-add", data)
            return res.data
        } catch (error) {
            console.error('Failed to create page:', error)
            throw new Error('Failed to create page')
        }
    },

    async updateRoles(pageId: string, roles: string[]): Promise<void> {
        if (!pageId) {
            throw new Error('Page ID is required')
        }

        try {
            await api.post(`/api/v1/pages/${pageId}/assign-roles`, { roles })
        } catch (error) {
            console.error('Failed to update page roles:', error)
            throw new Error('Failed to update page roles')
        }
    },

    async delete(pageId: string): Promise<void> {
        if (!pageId) {
            throw new Error('Page ID is required')
        }

        try {
            await api.delete(`/api/v1/pages/${pageId}`)
        } catch (error) {
            console.error('Failed to delete page:', error)
            throw new Error('Failed to delete page')
        }
    },

    async updateStatus(pageId: string, isActive: boolean): Promise<void> {
        if (!pageId) {
            throw new Error('Page ID is required')
        }

        try {
            await api.put(`/api/v1/pages/${pageId}/is-active?is_active=${isActive}`)
        } catch (error) {
            console.error('Failed to update page status:', error)
            throw new Error('Failed to update page status')
        }
    },

    // Fixed: This should get pages by role, not use pageId
    async getpagesByRole(roleId: string): Promise<PageItemByRole[]> {
        if (!roleId) {
            throw new Error('Role ID is required')
        }

        try {
            const response = await api.get(`/api/v1/roles/${roleId}/pages`)
            return Array.isArray(response.data) ? response.data : []
        } catch (error) {
            console.error('Failed to fetch pages by role:', error)
            // Return empty array instead of throwing to prevent UI crashes
            return []
        }
    },

    // Additional helper method to get a single page
    async getById(pageId: string): Promise<PageItem> {
        if (!pageId) {
            throw new Error('Page ID is required')
        }

        try {
            const res = await api.get(`/api/v1/pages/${pageId}`)
            return res.data
        } catch (error) {
            console.error('Failed to fetch page by ID:', error)
            throw new Error('Failed to fetch page')
        }
    },

    // Helper method to update a page
    async update(pageId: string, data: Partial<CreatePageData>): Promise<PageItem> {
        if (!pageId) {
            throw new Error('Page ID is required')
        }

        try {
            const res = await api.put(`/api/v1/pages/${pageId}`, data)
            return res.data
        } catch (error) {
            console.error('Failed to update page:', error)
            throw new Error('Failed to update page')
        }
    }
}