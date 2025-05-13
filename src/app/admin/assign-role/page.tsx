"use client"

import { AssignRolesModal } from "@/components/dialogs/assign-roles-modal"
import { SiteHeader } from "@/components/side-bar/site-header"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { AssignmentService } from "@/services/assignment_service"
import { Role, RoleService } from "@/services/role_service"
import { User, UserService } from "@/services/user_service"
import { IconRefresh } from "@tabler/icons-react"
import { useEffect, useState } from "react"

export default function AssignRolePage() {
    const [users, setUsers] = useState<User[]>([])
    const [roles, setRoles] = useState<Role[]>([])
    const [roleUser, setRoleUser] = useState<Role[]>([])

    const fetchUsersAndRoles = async () => {
        const userRes = await UserService.getAll()
        const roleRes = await RoleService.getAll()

        const usersWithRoles = await Promise.all(
            userRes.map(async (user) => {
                const roles = await RoleService.getRoleByUserId(user.id)
                return { ...user, roles }
            })
        )

        setUsers(usersWithRoles)
        setRoles(roleRes)

    }

    useEffect(() => {
        fetchUsersAndRoles()
    }, [])

    const handleChangeRole = async (userId: string, newRole: string) => {
        const updatedRoles = [newRole]
        await UserService.editDetail(userId, {}) // Optional: call update if needed
        // NOTE: Replace with UserService.assignRole(userId, updatedRoles) if exist
        setUsers((prev) =>
            prev.map((u) => (u.id === userId ? { ...u, roles: updatedRoles } : u))
        )
    }
    const roleMap = Object.fromEntries(roles.map((r) => [r.name, r.id]))

    return (
        <div>
            <SiteHeader topic="Assign Roles to Users" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs">
                            <Card className="@container/card">
                                <CardHeader className="flex items-center justify-between">
                                    <CardTitle className="text-xl">Assign Role</CardTitle>
                                    <Button size="sm" variant="outline" onClick={fetchUsersAndRoles}>
                                        <IconRefresh className="mr-2 size-4" /> Refresh
                                    </Button>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>User</TableHead>
                                                <TableHead>Current Role</TableHead>
                                                <TableHead className="text-right">Change Role</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {users.map((user) => (
                                                <TableRow key={user.id}>
                                                    <TableCell>{user.full_name}</TableCell>

                                                    <TableCell>{(user.roles ?? []).join(", ")}</TableCell>
                                                    <TableCell className="text-right">
                                                        <AssignRolesModal
                                                            userId={user.id}
                                                            userName={user.full_name}
                                                            currentRoles={(user.roles ?? []).map((name) => roleMap[name] ?? "")}
                                                            availableRoles={roles}
                                                            onSubmit={async (userId, selectedRoleIds) => {
                                                                await AssignmentService.assignRoleToUser(userId, selectedRoleIds)
                                                                fetchUsersAndRoles()
                                                            }}
                                                        />

                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
