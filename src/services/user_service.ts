import api from "@/lib/axios-client"

export interface User {
    id: string
    full_name: string
    username: string
    email: string
    table_tel: string
    roles: string[]
    is_active: boolean
    created_at: string
}


export const UserService = {
    async getAll(): Promise<User[]> {
        const res = await api.get("/api/v1/user/all")
        console.log(res.data)
        return res.data
    },

    async getById(userId: string): Promise<User> {
        const res = await api.get(`/api/v1/user/${userId}`)
        return res.data
    },

    async register(data: { name: string; username: string; password: string }): Promise<void> {
        await api.post("/api/v1/user/register", data)
    },

    async changePassword(userId: string, password: string): Promise<void> {
        await api.post(`/api/v1/user/${userId}/change-password`, { password })
    },

    async editDetail(userId: string, data: { name?: string; username?: string }): Promise<void> {
        await api.post(`/api/v1/user/${userId}/edit-detail`, data)
    },

    async delete(userId: string): Promise<void> {
        await api.delete(`/api/v1/user/${userId}`)
    },

    async removeRole(userId: string, roleId: string): Promise<void> {
        await api.delete(`/api/v1/user/${userId}/remove-role/${roleId}`)
    },
}

