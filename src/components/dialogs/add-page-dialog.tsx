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
import { PageService } from "@/services/page_service"
import { IconPlus } from "@tabler/icons-react"
import { useState } from "react"
import { toast } from "sonner"

export function AddPageDialog({ onSuccess }: { onSuccess?: () => void }) {
    const [open, setOpen] = useState(false)
    const [name, setName] = useState("")
    const [path, setPath] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!name.trim() || !path.trim()) return toast.error("All fields are required")
        try {
            setLoading(true)
            await PageService.create({ name, path })
            toast.success("Page created successfully")
            setName("")
            setPath("")
            setOpen(false)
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
                        <Label htmlFor="page-name">Page Name</Label>
                        <Input
                            id="page-name"
                            placeholder="e.g. Dashboard"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="page-path">Path</Label>
                        <Input
                            id="page-path"
                            placeholder="e.g. /dashboard"
                            value={path}
                            onChange={(e) => setPath(e.target.value)}
                        />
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
