import api from "@/lib/axios-client"

export interface Role {
    id: string
    name: string
    permissions?: string[]
}

export interface UserRole {
    id: string
    name: string
}

export const RoleService = {
    async getAll(): Promise<Role[]> {
        const res = await api.get("/api/v1/roles/all")
        console.log("Roles fetched:", res.data)
        return res.data
    },

    async create(name: string): Promise<Role> {
        const res = await api.post("/api/v1/roles/add-roles", { name })
        return res.data
    },

    async delete(roleId: string) {
        return api.delete(`/api/v1/roles/delete/${roleId}`)
    },

    async updatePermissions(roleId: string, permissions: string[]) {
        return api.put(`/api/v1/roles/${roleId}/permissions`, { permissions })
    },


    async getRoleByUserId(userId: string): Promise<string[]> {
        const res = await api.get(`/api/v1/roles/user/${userId}`)
        return res.data.map((r: { name: string }) => r.name)
    }

}
