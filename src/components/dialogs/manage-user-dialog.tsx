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
import { UserService } from "@/services/user_service"
import { useState } from "react"
import { toast } from "sonner"

interface ManageUserDialogProps {
    userId: string
    userName: string
    onSuccess?: () => void
}

export function ManageUserDialog({ userId, userName, onSuccess }: ManageUserDialogProps) {
    const [open, setOpen] = useState(false)
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const handleResetPassword = async () => {
        try {
            setLoading(true)
            await UserService.changePassword(userId, password)
            toast.success("Password reset successfully")
            setOpen(false)
            setPassword("")
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to reset password")
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async () => {
        try {
            setLoading(true)
            await UserService.delete(userId)
            toast.success("User deleted")
            setOpen(false)
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to delete user")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">Manage</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Manage User: {userName}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <div className="grid gap-2">
                        <Label htmlFor="password">New Password</Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 justify-end">
                        <Button variant="destructive" onClick={handleDelete} disabled={loading}>
                            Delete User
                        </Button>
                        <Button onClick={handleResetPassword} disabled={loading}>
                            {loading ? "Saving..." : "Reset Password"}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
