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
import { RoleService } from "@/services/role_service"
import { IconPlus } from "@tabler/icons-react"
import { useState } from "react"
import { toast } from "sonner"

export function AddRoleDialog({ onSuccess }: { onSuccess?: () => void }) {
    const [open, setOpen] = useState(false)
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!name.trim()) return toast.error("Role name is required")
        try {
            setLoading(true)
            await RoleService.create(name)
            toast.success("Role created successfully")
            setName("")
            setOpen(false)
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to create role")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm">
                    <IconPlus className="mr-2 size-4" /> Add Role
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Role</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <Label htmlFor="role-name">Role Name</Label>
                    <Input
                        id="role-name"
                        placeholder="e.g. Admin"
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
