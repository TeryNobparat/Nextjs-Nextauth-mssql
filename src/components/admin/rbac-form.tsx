"use client"
import { columns, Dataname } from "@/columns/role-columns"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RBACClient } from "@/services/rbac_control/rbac_service"
import Cookies from "js-cookie"
import { useEffect, useState } from "react"
import { TableList } from "./table-list-role"
const token = Cookies.get("auth_token") || ''
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://default-base-url.com"
const api = new RBACClient(BASE_URL, token)

export function RoleBaseComtrol() {
    const [dataRoles, setDataRoles] = useState<Dataname[]>([])
    const [dataPermissions, setDataPermissions] = useState<Dataname[]>([])
    const [nameRole, setNameRole] = useState('')
    const [namePermission, setNamePermission] = useState('')
    const [refreshRoles, setRefreshRoles] = useState(false);
    const [refreshPermissions, setRefreshPermissions] = useState(false);

    const handleAddRole = async () => {
        if (!nameRole.trim()) return alert("Role name cannot be empty");

        await api.postAddRole({ name: nameRole });
        setNameRole('');
        setRefreshRoles(prev => !prev); // ✅ refresh เฉพาะ roles
    };

    const handleAddPermission = async () => {
        if (!namePermission.trim()) return alert("Permission name cannot be empty");

        await api.postAddPermission({ name: namePermission });
        setNamePermission('');
        setRefreshPermissions(prev => !prev); // ✅ refresh เฉพาะ permissions
    };


    useEffect(() => {
        api.getRoles().then(setDataRoles);
    }, [refreshRoles]);

    useEffect(() => {
        api.getPermissions().then(setDataPermissions);
    }, [refreshPermissions]);


    return (
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-2">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Create Role</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={async (e) => {
                        e.preventDefault();
                        await handleAddRole();
                    }}>
                        <div className="grid w-full items-center gap-2">
                            <Label htmlFor="name">Name</Label>
                            <div className="flex items-center space-x-4">
                                <Input id="name" placeholder="New Role" value={nameRole} onChange={(e) => {
                                    setNameRole(e.target.value)
                                }} />
                                <Button type="submit">Create</Button>
                            </div>
                        </div>
                    </form>
                    <TableList data={dataRoles} columns={columns} />
                </CardContent>
            </Card>
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Create Permission</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={async (e) => {
                        e.preventDefault();
                        await handleAddPermission();
                    }}>
                        <div className="grid w-full items-center gap-2">
                            <Label htmlFor="name">Name</Label>
                            <div className="flex items-center space-x-4">
                                <Input id="name" placeholder="New Permission" value={namePermission} onChange={(e) => {
                                    setNamePermission(e.target.value)
                                }} />
                                <Button type="submit">Create</Button>
                            </div>
                        </div>
                    </form>
                    <TableList data={dataPermissions} columns={columns} />
                </CardContent>
            </Card>
        </div>
    )
}
