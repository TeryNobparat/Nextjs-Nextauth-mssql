"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { useState } from "react"
import { toast } from "sonner"

interface RoleItem {
    id: string
    name: string
}

interface ManagePageRolesDialogProps {
    pageId: string
    pageTitle: string
    currentRoles: string[]
    availableRoles: RoleItem[]
    isActive: boolean
    onSubmit: (pageId: string, roles: string[], isActive: boolean) => Promise<void>
}

export function ManagePageRolesDialog({
    pageId,
    pageTitle,
    currentRoles,
    availableRoles,
    isActive,
    onSubmit,
}: ManagePageRolesDialogProps) {
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState<string[]>(currentRoles ?? [])
    const [active, setActive] = useState(isActive)
    const [loading, setLoading] = useState(false)

    const toggleRole = (roleId: string) => {
        setSelected((prev) =>
            prev.includes(roleId) ? prev.filter((r) => r !== roleId) : [...prev, roleId]
        )
    }

    const handleSubmit = async () => {
        try {
            setLoading(true)
            await onSubmit(pageId, selected, active)
            toast.success("Page access updated")
            setOpen(false)
        } catch (err) {
            toast.error("Failed to update page access")
        } finally {
            setLoading(false)
        }
    }
    console.log("selected", currentRoles)

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">Manage</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Manage Access: {pageTitle}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <div className="flex flex-wrap gap-2">
                        {availableRoles.map((role) => (

                            <Button
                                key={role.id}
                                size="sm"
                                variant={selected.includes(role.id) ? "default" : "outline"}
                                onClick={() => toggleRole(role.id)}
                            >
                                {role.name}
                            </Button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 pt-4">
                        <Switch id="active-toggle" checked={active} onCheckedChange={setActive} />
                        <label htmlFor="active-toggle" className="text-sm">Is Active</label>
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
