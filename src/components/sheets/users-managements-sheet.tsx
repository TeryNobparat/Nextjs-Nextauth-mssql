// File: components/users/ManageUserSheet.tsx
"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { AssignmentService } from "@/services/assignment_service"
import { UserService } from "@/services/user_service"
import { IconSettings } from "@tabler/icons-react"
import { useState } from "react"
import { toast } from "sonner"

interface ManageUserSheetProps {
    userId: string
    userName: string
    currentRoles: string[]
    availableRoles: { id: string; name: string }[]
    onSuccess?: () => void
}

export function ManageUserSheet({
    userId,
    userName,
    currentRoles,
    availableRoles,
    onSuccess,
}: ManageUserSheetProps) {
    const [open, setOpen] = useState(false)
    const [password, setPassword] = useState("")
    const [selectedRoles, setSelectedRoles] = useState<string[]>(currentRoles ?? [])
    const [loading, setLoading] = useState(false)

    const toggleRole = (roleId: string) => {
        setSelectedRoles((prev) =>
            prev.includes(roleId) ? prev.filter((r) => r !== roleId) : [...prev, roleId]
        )
    }

    const handleSaveAll = async () => {
        try {
            setLoading(true)
            let changed = false

            if (password.trim().length > 0) {
                await UserService.changePassword(userId, password)
                toast.success("Password reset successfully")
                changed = true
            }

            const getValidRoleIds = () => {
                const validIds = availableRoles.map((r) => r.id)
                return selectedRoles.filter((r) => validIds.includes(r))
            }
            const validSelected = getValidRoleIds()

            if (JSON.stringify(validSelected.sort()) !== JSON.stringify(currentRoles.sort())) {
                console.log("Updating roles", validSelected)
                await AssignmentService.assignRoleToUser(userId, validSelected)
                toast.success("Roles updated")
                changed = true
            }

            if (!changed) {
                toast.info("Nothing changed")
            } else {
                onSuccess?.()
                setOpen(false)
            }

            setPassword("")
        } catch (err) {
            toast.error("Failed to save changes")
            console.error(err)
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
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button size="sm" variant="outline">
                    <IconSettings className="mr-2 size-4" /> Manage
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Manage User: {userName}</SheetTitle>
                </SheetHeader>
                <div className="grid gap-4 p-4">
                    <div className="grid gap-2">
                        <Label htmlFor="password">New Password</Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label>Assign Roles</Label>
                        <div className="flex flex-wrap gap-2">
                            {availableRoles.map((role) => (
                                <Button
                                    key={role.id}
                                    size="sm"
                                    variant={selectedRoles.includes(role.id) ? "default" : "outline"}
                                    onClick={() => toggleRole(role.id)}
                                >
                                    {role.name}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                        <Button variant="destructive" onClick={handleDelete} disabled={loading}>
                            Delete User
                        </Button>
                        <Button onClick={handleSaveAll} disabled={loading}>
                            {loading ? "Saving..." : "Save"}
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}
