"use client"

import { AddRoleDialog } from "@/components/dialogs/add-role-dialog"
import { RolesManagerSheet } from "@/components/sheets/RolesManagements"
import { SiteHeader } from "@/components/side-bar/site-header"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { PageItem, PageService } from "@/services/page_service"
import { Permission, PermissionService } from "@/services/permission_service"
import { Role, RoleService } from "@/services/role_service"
import { useEffect, useMemo, useState } from "react"

export default function RoleManagementPage() {
    const [roles, setRoles] = useState<Role[]>([])
    const [perm, setPerm] = useState<Permission[]>([])
    const [pages, setPages] = useState<PageItem[]>([])

    const fetchRoles = async () => {
        const [roleRes, permRes, pagesRes] = await Promise.all([
            RoleService.getAll(),
            PermissionService.getAll(),
            PageService.getAll()
        ])
        setRoles(roleRes)
        setPerm(permRes)
        setPages(pagesRes)
    }

    const permissionNameMap = useMemo(() => {
        const map = new Map<string, string>()
        perm.forEach((p) => map.set(p.id, p.name))
        return map
    }, [perm])

    useEffect(() => {
        fetchRoles()
    }, [])

    return (
        <div>
            <SiteHeader topic="Role Management" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs">
                            <Card className="@container/card">
                                <CardHeader className="flex items-center justify-between">
                                    <CardTitle className="text-xl">Role Management</CardTitle>
                                    <AddRoleDialog onSuccess={fetchRoles} />
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Role</TableHead>
                                                <TableHead>Permissions</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {roles.map((role) => (
                                                <TableRow key={role.id}>
                                                    <TableCell>{role.name}</TableCell>
                                                    <TableCell>
                                                        {(role.permissions ?? [])
                                                            .map((permId: string) => permissionNameMap.get(permId) ?? permId)
                                                            .join(", ")}
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <RolesManagerSheet
                                                            roleID={role.id}
                                                            roleName={role.name}
                                                            currentPermission={role.permissions ?? []}
                                                            currentPages={role.pages ?? []}
                                                            availablePermission={perm}
                                                            availablePage={pages}
                                                            onSuccess={fetchRoles}
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
