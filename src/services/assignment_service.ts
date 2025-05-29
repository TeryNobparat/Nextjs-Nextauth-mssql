import api from "@/lib/axios-client";

export interface User {
    id: string;
    name: string;
    email?: string;
    roles: string[];
}

export interface Role {
    id: string;
    name: string;
    permissions?: string[];
}

export interface Page {
    id: string;
    name: string;
    title?: string;
    path: string;
    roles: string[];
}

export const AssignmentService = {
    async assignRoleToUser(userId: string, roles: string[]): Promise<void> {
        if (!userId) {
            throw new Error('User ID is required');
        }

        try {
            await api.post(`/api/v1/user/${userId}/roles`, { roles });
        } catch (error) {
            console.error('Failed to assign roles to user:', error);
            throw new Error('Failed to assign roles to user');
        }
    },

    // Fixed: This should assign pages to role, not the other way around
    async assignPageToRole(roleId: string, pageIds: string[]): Promise<void> {
        if (!roleId) {
            throw new Error('Role ID is required');
        }

        try {
            await api.post(`/api/v1/roles/${roleId}/pages`, pageIds);
        } catch (error) {
            console.error('Failed to assign pages to role:', error);
            throw new Error('Failed to assign pages to role');
        }
    },

    async assignPermissionsToRole(roleId: string, permissions: string[]): Promise<void> {
        if (!roleId) {
            throw new Error('Role ID is required');
        }

        try {
            await api.post(`/api/v1/roles/${roleId}/permissions`, permissions);
        } catch (error) {
            console.error('Failed to assign permissions to role:', error);
            throw new Error('Failed to assign permissions to role');
        }
    },

    async getUsers(): Promise<User[]> {
        try {
            const res = await api.get("/api/v1/users");
            return Array.isArray(res.data) ? res.data : [];
        } catch (error) {
            console.error('Failed to fetch users:', error);
            throw new Error('Failed to fetch users');
        }
    },

    async getRoles(): Promise<Role[]> {
        try {
            const res = await api.get("/api/v1/roles");
            return Array.isArray(res.data) ? res.data : [];
        } catch (error) {
            console.error('Failed to fetch roles:', error);
            throw new Error('Failed to fetch roles');
        }
    },

    async getPages(): Promise<Page[]> {
        try {
            const res = await api.get("/api/v1/pages");
            return Array.isArray(res.data) ? res.data : [];
        } catch (error) {
            console.error('Failed to fetch pages:', error);
            throw new Error('Failed to fetch pages');
        }
    },

    // Additional useful methods
    async removeRoleFromUser(userId: string, roleId: string): Promise<void> {
        if (!userId || !roleId) {
            throw new Error('User ID and Role ID are required');
        }

        try {
            await api.delete(`/api/v1/user/${userId}/roles/${roleId}`);
        } catch (error) {
            console.error('Failed to remove role from user:', error);
            throw new Error('Failed to remove role from user');
        }
    },

    async removePageFromRole(roleId: string, pageId: string): Promise<void> {
        if (!roleId || !pageId) {
            throw new Error('Role ID and Page ID are required');
        }

        try {
            await api.delete(`/api/v1/roles/${roleId}/pages/${pageId}`);
        } catch (error) {
            console.error('Failed to remove page from role:', error);
            throw new Error('Failed to remove page from role');
        }
    },

    async removePermissionFromRole(roleId: string, permissionId: string): Promise<void> {
        if (!roleId || !permissionId) {
            throw new Error('Role ID and Permission ID are required');
        }

        try {
            await api.delete(`/api/v1/roles/${roleId}/permissions/${permissionId}`);
        } catch (error) {
            console.error('Failed to remove permission from role:', error);
            throw new Error('Failed to remove permission from role');
        }
    },

    // Bulk operations
    async assignMultipleRolesToUser(userId: string, roleIds: string[]): Promise<void> {
        if (!userId) {
            throw new Error('User ID is required');
        }

        try {
            await api.put(`/api/v1/user/${userId}/roles`, { roles: roleIds });
        } catch (error) {
            console.error('Failed to assign multiple roles to user:', error);
            throw new Error('Failed to assign multiple roles to user');
        }
    },

    async getUserRoles(userId: string): Promise<Role[]> {
        if (!userId) {
            throw new Error('User ID is required');
        }

        try {
            const res = await api.get(`/api/v1/user/${userId}/roles`);
            return Array.isArray(res.data) ? res.data : [];
        } catch (error) {
            console.error('Failed to fetch user roles:', error);
            throw new Error('Failed to fetch user roles');
        }
    },

    async getRolePermissions(roleId: string): Promise<string[]> {
        if (!roleId) {
            throw new Error('Role ID is required');
        }

        try {
            const res = await api.get(`/api/v1/roles/${roleId}/permissions`);
            return Array.isArray(res.data) ? res.data : [];
        } catch (error) {
            console.error('Failed to fetch role permissions:', error);
            throw new Error('Failed to fetch role permissions');
        }
    }
};