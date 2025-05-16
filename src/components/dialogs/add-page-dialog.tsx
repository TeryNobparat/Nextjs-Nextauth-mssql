"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PageService } from "@/services/page_service"
import { IconPlus } from "@tabler/icons-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export function AddPageDialog({ onSuccess }: { onSuccess?: () => void }) {
    const [open, setOpen] = useState(false)
    const [title, setTitle] = useState("")
    const [path, setPath] = useState("")
    const [icon, setIcon] = useState("")
    const [parentId, setParentId] = useState("")
    const [orderIndex, setOrderIndex] = useState(0)
    const [isActive, setIsActive] = useState(true)
    const [loading, setLoading] = useState(false)
    const [parentOptions, setParentOptions] = useState<{ id: string; title: string }[]>([])

    useEffect(() => {
        const fetchParents = async () => {
            const allPages = await PageService.getAll()
            const parents = allPages.filter((p) => p.parent_id === null)
            setParentOptions(parents)
        }
        if (open) fetchParents()
    }, [open])

    const handleSubmit = async () => {
        if (!title.trim() || !path.trim()) {
            toast.error("Title and Path are required")
            return
        }
        try {
            setLoading(true)
            await PageService.create({
                title,
                path,
                icon,
                parent_id: parentId === "none" ? null : parentId,
                order_index: Number(orderIndex),
                is_active: isActive,
            })
            toast.success("Page created successfully")
            setOpen(false)
            setTitle("")
            setPath("")
            setIcon("")
            setParentId("")
            setOrderIndex(0)
            setIsActive(true)
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to create page")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm">
                    <IconPlus className="mr-2 size-4" /> Add Page
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Page</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <div className="grid gap-2">
                        <Label htmlFor="page-title">Title</Label>
                        <Input id="page-title" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="page-path">Path</Label>
                        <Input id="page-path" value={path} onChange={(e) => setPath(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="page-icon">Icon</Label>
                        <Input id="page-icon" value={icon} onChange={(e) => setIcon(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="parent-id">Parent Page</Label>
                        <Select value={parentId} onValueChange={setParentId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select parent page" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                {parentOptions.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="order-index">Order Index</Label>
                        <Input
                            id="order-index"
                            type="number"
                            value={orderIndex}
                            onChange={(e) => setOrderIndex(Number(e.target.value))}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="is-active"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                        />
                        <Label htmlFor="is-active">Is Active</Label>
                    </div>
                </div>
                <div className="flex justify-end">
                    <Button onClick={handleSubmit} disabled={loading}>
                        {loading ? "Saving..." : "Save"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
