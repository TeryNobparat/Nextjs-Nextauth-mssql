import api from "@/lib/axios-client"

export interface Role {
    id: string
    name: string
    permissions?: string[]
    pages?: string[]
}

export interface UserRole {
    id: string
    name: string
}

export const RoleService = {
    async getAll(): Promise<Role[]> {
        const res = await api.get("/api/v1/roles/all")
        return res.data
    },

    async create(name: string): Promise<Role> {
        const res = await api.post("/api/v1/roles/add-roles", { name })
        return res.data
    },

    async delete(roleId: string) {
        return api.delete(`/api/v1/roles/delete/${roleId}`)
    },

    async getRoleByUserId(userId: string): Promise<string[]> {
        const res = await api.get(`/api/v1/roles/user/${userId}`)
        return res.data.map((r: { name: string }) => r.name)
    }

}
