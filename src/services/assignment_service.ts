import api from "@/lib/axios-client";

export const AssignmentService = {
    async assignRoleToUser(userId: string, roles: string[]): Promise<void> {
        console.log("Assigning roles to user", userId, roles);
        await api.put(`/api/v1/users/${userId}/roles`, { roles })
    },

    async assignPageToRole(pageId: string, roles: string[]): Promise<void> {
        await api.put(`/api/v1/pages/${pageId}/roles`, { roles })
    },

    async getUsers(): Promise<{ id: string; name: string; roles: string[] }[]> {
        const res = await api.get("/api/v1/users")
        return res.data
    },

    async getRoles(): Promise<{ id: string; name: string }[]> {
        const res = await api.get("/api/v1/roles")
        return res.data
    },

    async getPages(): Promise<{ id: string; name: string; path: string; roles: string[] }[]> {
        const res = await api.get("/api/v1/pages")
        return res.data
    }
}
