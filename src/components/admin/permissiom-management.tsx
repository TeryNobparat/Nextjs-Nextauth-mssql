// app/admin/permissions/page.tsx
"use client"

import { SiteHeader } from "@/components/side-bar/site-header"
import { Button } from "@/components/ui/button"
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
import { IconPlus, IconShieldCheck } from "@tabler/icons-react"
import { useEffect, useState } from "react"

interface Permission {
    id: string
    name: string
    roles: string[]
}

export default function PermissionManagementComponent() {
    const [permissions, setPermissions] = useState<Permission[]>([])

    useEffect(() => {
        // TODO: fetch permissions from API
        setPermissions([
            { id: "1", name: "can_view_dashboard", roles: ["User", "Admin"] },
            { id: "2", name: "can_manage_user", roles: ["Admin"] },
        ])
    }, [])

    return (
        <div>
            <SiteHeader topic="Permission Management" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs">
                            <Card className="@container/card">
                                <CardHeader className="flex items-center justify-between">
                                    <CardTitle className="text-xl">Permission Management</CardTitle>
                                    <Button size="sm">
                                        <IconPlus className="mr-2 size-4" /> Add Permission
                                    </Button>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Permission</TableHead>
                                                <TableHead>Assigned Roles</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {permissions.map((p) => (
                                                <TableRow key={p.id}>
                                                    <TableCell>{p.name}</TableCell>
                                                    <TableCell>{p.roles.join(", ")}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button size="sm" variant="outline">
                                                            <IconShieldCheck className="mr-2 size-4" /> Assign to Roles
                                                        </Button>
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
