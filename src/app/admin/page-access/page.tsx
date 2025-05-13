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
import { ProtectedPage } from "@/utils/ProtectedPage"
import { IconRefresh } from "@tabler/icons-react"
import { useEffect, useState } from "react"

interface PageItem {
    id: string
    name: string
    path: string
    roles: string[]
}

interface Role {
    id: string
    name: string
}

export default function AssignPageAccess() {
    const [pages, setPages] = useState<PageItem[]>([])
    const [roles, setRoles] = useState<Role[]>([])

    useEffect(() => {
        // TODO: fetch pages + roles from backend
        setPages([
            {
                id: "1",
                name: "Dashboard",
                path: "/dashboard",
                roles: ["User", "Admin"],
            },
        ])
        setRoles([
            { id: "user", name: "User" },
            { id: "admin", name: "Admin" },
            { id: "gods", name: "Gods" },
        ])
    }, [])

    const handleAssign = (pageId: string, roleName: string) => {
        setPages((prev) =>
            prev.map((p) =>
                p.id === pageId
                    ? {
                        ...p,
                        roles: p.roles.includes(roleName)
                            ? p.roles.filter((r) => r !== roleName)
                            : [...p.roles, roleName],
                    }
                    : p
            )
        )
        // TODO: update backend
    }

    return (
        <div>
            <ProtectedPage allowedRoles={["Admin"]} />
            <SiteHeader topic="Assign Pages to Roles" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs">
                            <Card className="@container/card">
                                <CardHeader className="flex items-center justify-between">
                                    <CardTitle className="text-xl">Assign Page Access</CardTitle>
                                    <Button size="sm" variant="outline">
                                        <IconRefresh className="mr-2 size-4" /> Refresh
                                    </Button>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Page</TableHead>
                                                <TableHead>Path</TableHead>
                                                <TableHead className="text-right">Assigned Roles</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pages.map((page) => (
                                                <TableRow key={page.id}>
                                                    <TableCell>{page.name}</TableCell>
                                                    <TableCell>{page.path}</TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex flex-wrap justify-end gap-2">
                                                            {roles.map((role) => (
                                                                <Button
                                                                    key={role.id}
                                                                    size="sm"
                                                                    variant={page.roles.includes(role.name) ? "default" : "outline"}
                                                                    onClick={() => handleAssign(page.id, role.name)}
                                                                >
                                                                    {role.name}
                                                                </Button>
                                                            ))}
                                                        </div>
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