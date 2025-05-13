"use client"

import { SiteHeader } from "@/components/side-bar/site-header"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { IconPlus } from "@tabler/icons-react"
import { useEffect, useState } from "react"

interface PageItem {
    id: string
    name: string
    path: string
    requiredPermission: string
}

export default function PageManagement() {
    const [pages, setPages] = useState<PageItem[]>([])
    const [name, setName] = useState("")
    const [path, setPath] = useState("")
    const [permission, setPermission] = useState("")

    useEffect(() => {
        // TODO: fetch pages from backend
        setPages([
            {
                id: "1",
                name: "Dashboard",
                path: "/dashboard",
                requiredPermission: "can_view_dashboard",
            },
        ])
    }, [])

    const handleAddPage = () => {
        if (!name || !path || !permission) return
        const newPage: PageItem = {
            id: crypto.randomUUID(),
            name,
            path,
            requiredPermission: permission,
        }
        setPages((prev) => [...prev, newPage])
        setName("")
        setPath("")
        setPermission("")
        // TODO: POST to backend
    }

    return (
        <div>
            <SiteHeader topic="Page Management" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs">
                            <Card className="@container/card">
                                <CardHeader>
                                    <CardTitle className="text-xl">Add Page</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-4 md:grid-cols-3">
                                        <Input
                                            placeholder="Page name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                        <Input
                                            placeholder="Path (e.g. /reports)"
                                            value={path}
                                            onChange={(e) => setPath(e.target.value)}
                                        />
                                        <Input
                                            placeholder="Required permission"
                                            value={permission}
                                            onChange={(e) => setPermission(e.target.value)}
                                        />
                                    </div>
                                    <div className="mt-4 text-right">
                                        <Button onClick={handleAddPage}>
                                            <IconPlus className="mr-2 size-4" /> Add Page
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="@container/card">
                                <CardHeader>
                                    <CardTitle className="text-xl">All Pages</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Name</TableHead>
                                                <TableHead>Path</TableHead>
                                                <TableHead>Required Permission</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pages.map((p) => (
                                                <TableRow key={p.id}>
                                                    <TableCell>{p.name}</TableCell>
                                                    <TableCell>{p.path}</TableCell>
                                                    <TableCell>{p.requiredPermission}</TableCell>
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
