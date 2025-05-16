"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { PermissionService } from "@/services/permission_service"
import { RoleService } from "@/services/role_service"
import { useEffect, useState } from "react"
import { toast } from "sonner"

interface AssignPermissionDialogProps {
    permissionId: string
    permissionName: string
    onSuccess?: () => void
}

export function AssignPermissionDialog({ permissionId, permissionName, onSuccess }: AssignPermissionDialogProps) {
    const [open, setOpen] = useState(false)
    const [roles, setRoles] = useState<{ id: string; name: string }[]>([])
    const [selected, setSelected] = useState<string[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (open) {
            RoleService.getAll().then(setRoles)
        }
    }, [open])

    const toggleRole = (roleId: string) => {
        setSelected((prev) =>
            prev.includes(roleId) ? prev.filter((r) => r !== roleId) : [...prev, roleId]
        )
    }

    const handleAssign = async () => {
        try {
            setLoading(true)
            await PermissionService.assignToRoles(permissionId, selected)
            toast.success("Permission assigned to roles")
            setOpen(false)
            setSelected([])
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to assign permission")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                    Assign to Roles
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Assign "{permissionName}"</DialogTitle>
                </DialogHeader>
                <div className="flex flex-wrap gap-2 py-2">
                    {roles.map((role) => (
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
                <div className="flex justify-end pt-4">
                    <Button onClick={handleAssign} disabled={loading}>
                        {loading ? "Saving..." : "Save"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
