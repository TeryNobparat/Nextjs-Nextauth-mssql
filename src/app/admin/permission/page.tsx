"use client"

import { AddPermissionDialog } from "@/components/dialogs/add-permission-dialog"
import { RemovePermissionDialog } from "@/components/dialogs/remove-permission-dialog"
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
import { PermissionService } from "@/services/permission_service"
import { IconRefresh } from "@tabler/icons-react"
import { useEffect, useState } from "react"

export default function PermissionManagementPage() {
    const [permissions, setPermissions] = useState<{ id: string; name: string }[]>([])

    const fetchPermissions = async () => {
        const res = await PermissionService.getAll()
        setPermissions(res)
    }

    useEffect(() => {
        fetchPermissions()
    }, [])

    return (
        <div className="flex flex-1 flex-col">
            <SiteHeader topic="Permissions Management" />
            <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                    <div className="grid grid-cols-1 gap-4 px-4 lg:px-6">
                        <Card className="@container/card">
                            <CardHeader className="flex items-center justify-between">
                                <CardTitle className="text-xl">Permission Management</CardTitle>
                                <div className="flex gap-2">
                                    <AddPermissionDialog onSuccess={fetchPermissions} />
                                    <Button size="sm" variant="outline" onClick={fetchPermissions}>
                                        <IconRefresh className="mr-2 size-4" /> Refresh
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Permission</TableHead>
                                            <TableHead className="text-right">Assign</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {permissions.map((perm) => (
                                            <TableRow key={perm.id}>
                                                <TableCell>{perm.name}</TableCell>
                                                <TableCell className="text-right">
                                                    <RemovePermissionDialog
                                                        permissionId={perm.id}
                                                        permissionName={perm.name}
                                                        onSuccess={fetchPermissions}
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
    )
}
