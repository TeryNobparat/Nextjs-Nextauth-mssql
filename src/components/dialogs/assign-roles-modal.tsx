"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react"
import { toast } from "sonner"

interface RoleItem {
    id: string
    name: string
}

interface AssignRolesModalProps {
    userId: string
    userName: string
    currentRoles: string[] // role ids
    availableRoles: RoleItem[]
    onSubmit: (userId: string, selectedRoleIds: string[]) => Promise<void>
}

export function AssignRolesModal({
    userId,
    userName,
    currentRoles,
    availableRoles,
    onSubmit,
}: AssignRolesModalProps) {
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState<string[]>(currentRoles ?? [])
    const [loading, setLoading] = useState(false)

    const toggleRole = (roleId: string) => {
        setSelected((prev) =>
            prev.includes(roleId) ? prev.filter((r) => r !== roleId) : [...prev, roleId]
        )
    }

    const handleSubmit = async () => {
        try {
            setLoading(true)
            await onSubmit(userId, selected)
            toast.success("Roles updated")
            setOpen(false)
        } catch (err) {
            toast.error("Failed to update roles")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                    Assign Roles
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Assign Roles to {userName}</DialogTitle>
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