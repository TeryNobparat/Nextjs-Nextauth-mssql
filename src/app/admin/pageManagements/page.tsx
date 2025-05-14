"use client"

import { AddPageDialog } from "@/components/dialogs/add-page-dialog"
import { ManagePageRolesDialog } from "@/components/dialogs/manage-page-roles-dialog"
import { SiteHeader } from "@/components/side-bar/site-header"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { PageItem, PageService } from "@/services/page_service"
import { Role, RoleService } from "@/services/role_service"
import { IconRefresh } from "@tabler/icons-react"
import { useEffect, useState } from "react"

export default function PageManagement() {
    const [pages, setPages] = useState<PageItem[]>([])
    const [roles, setRoles] = useState<Role[]>([])
    const [pathFilter, setPathFilter] = useState("all")
    const [loading, setLoading] = useState(false)

    const fetchPages = async () => {
        const res = await PageService.getAll()
        setPages(res)
    }

    const fetchRoles = async () => {
        const res = await RoleService.getAll()
        setRoles(res)
    }

    useEffect(() => {
        fetchPages()
        fetchRoles()
        setLoading(false)
    }, [loading])

    const handleUpdatePage = async (pageId: string, roleIds: string[], isActive: boolean) => {
        await PageService.updateRoles(pageId, roleIds)
        await PageService.updateStatus?.(pageId, isActive)
        setLoading((prev) => !prev)
    }

    const filteredPages = pathFilter === "all"
        ? pages
        : pages.filter((p) => p.path?.startsWith(`/${pathFilter}`))

    const roleMap = Object.fromEntries(roles.map((r) => [r.name, r.id]))
    console.log("roleMap", pages)
    return (
        <div>
            <SiteHeader topic="Page Management" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs">
                            <Card className="@container/card">
                                <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                    <CardTitle className="text-xl">Pages</CardTitle>
                                    <div className="flex flex-wrap gap-2 md:justify-end">
                                        <AddPageDialog onSuccess={fetchPages} />
                                        <Select value={pathFilter} onValueChange={setPathFilter}>
                                            <SelectTrigger className="w-32">
                                                <SelectValue placeholder="Filter Path" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">All</SelectItem>
                                                <SelectItem value="admin">admin</SelectItem>
                                                <SelectItem value="dashboard">dashboard</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Button size="sm" variant="outline" onClick={fetchPages}>
                                            <IconRefresh className="mr-2 size-4" /> Refresh
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Title</TableHead>
                                                <TableHead>Path</TableHead>
                                                <TableHead>Icon</TableHead>
                                                <TableHead>Order</TableHead>
                                                <TableHead>Active</TableHead>
                                                <TableHead className="text-right">Manage</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredPages.map((p) => (
                                                <TableRow key={p.id}>
                                                    <TableCell>{p.title}</TableCell>
                                                    <TableCell>{p.path}</TableCell>
                                                    <TableCell>{p.icon}</TableCell>
                                                    <TableCell>{p.order_index}</TableCell>
                                                    <TableCell>{p.is_active ? "✅" : "❌"}</TableCell>
                                                    <TableCell className="text-right">
                                                        <ManagePageRolesDialog
                                                            pageId={p.id}
                                                            pageTitle={p.title}
                                                            currentRoles={p.roles ?? []}
                                                            // currentRoles={(user.roles ?? []).map((name) => roleMap[name] ?? "")}
                                                            availableRoles={roles}
                                                            isActive={p.is_active ?? true}
                                                            onSubmit={handleUpdatePage}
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
