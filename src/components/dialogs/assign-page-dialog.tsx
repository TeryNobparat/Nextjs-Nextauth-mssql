"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AssignmentService } from "@/services/assignment_service"
import { IconFileTextShield } from "@tabler/icons-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export function AssignPageToRoleDialog({ onSuccess }: { onSuccess?: () => void }) {
    const [open, setOpen] = useState(false)
    const [selectedPage, setSelectedPage] = useState<string>("")
    const [selectedRoles, setSelectedRoles] = useState<string[]>([])
    const [pages, setPages] = useState<{ id: string; name: string }[]>([])
    const [roles, setRoles] = useState<{ id: string; name: string }[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        AssignmentService.getPages().then((res) => {
            setPages(res.map(({ id, name }) => ({ id, name })))
        })
        AssignmentService.getRoles().then(setRoles)
    }, [])

    const handleAssign = async () => {
        if (!selectedPage || selectedRoles.length === 0) {
            toast.error("Please select page and at least one role")
            return
        }
        try {
            setLoading(true)
            await AssignmentService.assignPageToRole(selectedPage, selectedRoles)
            toast.success("Access assigned successfully")
            setOpen(false)
            onSuccess?.()
        } catch (err) {
            toast.error("Failed to assign access")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                    <IconFileTextShield className="mr-2 size-4" /> Assign Page to Role
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Assign Page Access</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <div className="grid gap-2">
                        <span className="text-sm font-medium">Select Page</span>
                        <Select onValueChange={setSelectedPage} value={selectedPage}>
                            <SelectTrigger>
                                <SelectValue placeholder="Choose a page" />
                            </SelectTrigger>
                            <SelectContent>
                                {pages.map((page) => (
                                    <SelectItem key={page.id} value={page.id}>
                                        {page.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <span className="text-sm font-medium">Select Role(s)</span>
                        <div className="flex flex-wrap gap-2">
                            {roles.map((role) => (
                                <Button
                                    key={role.id}
                                    size="sm"
                                    variant={selectedRoles.includes(role.name) ? "default" : "outline"}
                                    onClick={() => {
                                        setSelectedRoles((prev) =>
                                            prev.includes(role.name)
                                                ? prev.filter((r) => r !== role.name)
                                                : [...prev, role.name]
                                        )
                                    }}
                                >
                                    {role.name}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex justify-end">
                    <Button onClick={handleAssign} disabled={loading}>
                        {loading ? "Assigning..." : "Assign"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
