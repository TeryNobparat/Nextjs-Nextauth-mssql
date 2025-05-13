import api from "@/lib/axios-client"

export interface Permission {
    id: string
    name: string
    roles?: string[]
}

export const PermissionService = {
    async getAll(): Promise<Permission[]> {
        const res = await api.get("/api/v1/permission")
        return res.data
    },

    async create(name: string): Promise<Permission> {
        const res = await api.post("/api/v1/permission/add-permission", { name })
        return res.data
    },

    async delete(permissionId: string) {
        return api.delete(`/api/v1/permission/delete/${permissionId}`)
    },

    async assignToRole(permissionId: string, roleId: string) {
        return api.post(`/api/v1/permission/${permissionId}/assign`, { roleId })
    },
}
