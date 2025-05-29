"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { PermissionService } from "@/services/permission_service"
import { useState } from "react"
import { toast } from "sonner"

interface AssignPermissionDialogProps {
    permissionId: string
    permissionName: string
    onSuccess?: () => void
}

export function RemovePermissionDialog({ permissionId, permissionName, onSuccess }: AssignPermissionDialogProps) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)


    const handleDeletePermission = async () => {
        try {
            setLoading(true)
            await PermissionService.delete(permissionId)
            toast.success("Permission assigned to roles")
            setOpen(false)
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
                <Button size="sm" variant="destructive">
                    Remove
                </Button>

            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Remove "{permissionName}"</DialogTitle>
                </DialogHeader>
                <p>Do you want to datele the "<b>{permissionName}</b>" ?</p>
                <div className="flex justify-end pt-4">
                    <DialogClose asChild>
                        <Button type="button" variant="secondary" >
                            Close
                        </Button>
                    </DialogClose>
                    &nbsp;
                    <Button onClick={handleDeletePermission} disabled={loading} variant="secondary" className="bg-red-600">
                        {loading ? "Removing..." : "Remove"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
