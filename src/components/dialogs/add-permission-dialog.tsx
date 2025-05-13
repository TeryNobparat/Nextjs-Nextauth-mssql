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
import { PermissionService } from "@/services/permission_service"
import { IconPlus } from "@tabler/icons-react"
import { useState } from "react"
import { toast } from "sonner"

export function AddPermissionDialog({ onSuccess }: { onSuccess?: () => void }) {
    const [open, setOpen] = useState(false)
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!name.trim()) return toast.error("Permission name is required")
        try {
            setLoading(true)
            await PermissionService.create(name)
            toast.success("Permission created successfully")
            setName("")
            setOpen(false)
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to create permission")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm">
                    <IconPlus className="mr-2 size-4" /> Add Permission
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Permission</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <Label htmlFor="permission-name">Permission Name</Label>
                    <Input
                        id="permission-name"
                        placeholder="e.g. CAN_VIEW_DASHBOARD"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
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
