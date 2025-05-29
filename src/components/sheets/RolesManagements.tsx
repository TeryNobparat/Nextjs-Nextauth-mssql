// File: components/users/RolesManagerSheet.tsx
"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { AssignmentService } from "@/services/assignment_service"
import { RoleService } from "@/services/role_service"
import { IconSettings } from "@tabler/icons-react"
import { useState } from "react"
import { toast } from "sonner"
import { Checkbox } from "../ui/checkbox"

interface RolesManagerSheetProps {
    roleID: string
    roleName: string
    currentPermission: string[]
    currentPages: string[]
    availablePermission: { id: string; name: string }[]
    availablePage: { id: string; title: string }[]
    onSuccess?: () => void
}

export function RolesManagerSheet({
    roleID,
    roleName,
    currentPermission,
    currentPages,
    availablePermission,
    availablePage,
    onSuccess,
}: RolesManagerSheetProps) {
    const [open, setOpen] = useState(false)
    const [selectedPermission, setSelectedPermission] = useState<string[]>([...currentPermission])
    const [selectedPages, setSelectedPages] = useState<string[]>([...currentPages])
    const [loading, setLoading] = useState(false)


    const togglePermission = (permId: string) => {
        setSelectedPermission((prev) =>
            prev.includes(permId) ? prev.filter((r) => r !== permId) : [...prev, permId]
        )
    }

    const togglePages = (permId: string) => {
        setSelectedPages((prev) =>
            prev.includes(permId) ? prev.filter((r) => r !== permId) : [...prev, permId]
        )
    }

    const handleSaveAll = async () => {
        try {
            setLoading(true)
            let changed = false

            const validIds = availablePermission.map((p) => p.id)
            const filtered = selectedPermission.filter((id) => validIds.includes(id))

            const validIdPages = availablePage.map((p) => p.id)
            const filteredPage = selectedPages.filter((id) => validIdPages.includes(id))

            if (JSON.stringify(filtered.sort()) !== JSON.stringify(currentPermission.sort())) {
                await AssignmentService.assignPermissionsToRole(roleID, filtered)
                toast.success("Permissions updated")
                changed = true
            }

            if (JSON.stringify(filteredPage.sort()) !== JSON.stringify(currentPages.sort())) {
                await AssignmentService.assignPageToRole(roleID, filteredPage)
                toast.success("Permissions updated")
                changed = true
            }

            if (!changed) {
                toast.info("Nothing changed")
            } else {
                onSuccess?.()
                setOpen(false)
            }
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
            await RoleService.delete(roleID)
            toast.success("Role deleted")
            setOpen(false)
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to delete role")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button size="sm" variant="outline">
                    <IconSettings className="mr-2 size-4" /> Edit Permissions
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Manage Role: {roleName}</SheetTitle>
                </SheetHeader>
                <div className="grid gap-4 p-4">
                    <ScrollArea className="h-72 rounded-md border p-4">
                        <h4 className="mb-4 text-sm font-medium">Assign Permissions</h4>
                        {availablePermission.map((permission) => (
                            <div key={permission.id} className="mb-2">
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id={permission.id}
                                        checked={selectedPermission.includes(permission.id)}
                                        onCheckedChange={() => togglePermission(permission.id)}
                                    />
                                    <label
                                        htmlFor={permission.id}
                                        className="text-sm font-medium"
                                    >
                                        {permission.name}
                                    </label>
                                </div>
                                <Separator className="my-2" />
                            </div>
                        ))}
                    </ScrollArea>
                    <ScrollArea className="h-72 rounded-md border p-4">
                        <h4 className="mb-4 text-sm font-medium">Assign Permissions</h4>
                        {availablePage.map((page) => (
                            <div key={page.id} className="mb-2">
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id={page.id}
                                        checked={selectedPages.includes(page.id)}
                                        onCheckedChange={() => togglePages(page.id)}
                                    />
                                    <label
                                        htmlFor={page.id}
                                        className="text-sm font-medium"
                                    >
                                        {page.title}
                                    </label>
                                </div>
                                <Separator className="my-2" />
                            </div>
                        ))}
                    </ScrollArea>
                    <Separator />
                    <div className="flex gap-2 justify-end">
                        <Button variant="destructive" onClick={handleDelete} disabled={loading}>
                            Delete Role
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