import axios, { AxiosInstance } from "axios";

export class RBACClient {
    private client: AxiosInstance;

    constructor(baseURL: string, token: string) {
        this.client = axios.create({
            baseURL,
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
    }

    async getRoles() {
        const res = await this.client.get("/roles/");
        return res.data;
    }
    async getPermissions() {
        const res = await this.client.get("/permission/");
        return res.data;
    }

    async postAddRole(data: any) {
        const res = await this.client.post("/roles/add-roles", data);
        return res.data;
    }
    async postAddPermission(data: any) {
        const res = await this.client.post("/permission/add-permission", data);
        return res.data;
    }

    async delRole(role_id: string) {
        const res = await this.client.delete(`/roles/delete/${role_id}`)
        return res.data;
    }


}