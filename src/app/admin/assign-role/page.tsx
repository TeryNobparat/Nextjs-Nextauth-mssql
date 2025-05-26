"use client";

import { AssignRolesModal } from "@/components/dialogs/assign-roles-modal";
import { SiteHeader } from "@/components/side-bar/site-header";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";

import { AssignmentService } from "@/services/assignment_service";
import { Role, RoleService } from "@/services/role_service";
import { User, UserService } from "@/services/user_service";
import { IconRefresh } from "@tabler/icons-react";

export default function AssignRolePage() {
    const [users, setUsers] = useState<User[]>([]);
    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchUsersAndRoles = async () => {
        setLoading(true);
        try {
            const [userRes, roleRes] = await Promise.all([
                UserService.getAll(),
                RoleService.getAll(),
            ]);
            setUsers(userRes);
            setRoles(roleRes);
        } catch (error) {
            console.error("Failed to fetch users/roles", error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchUsersAndRoles();
    }, []);

    const roleMap = Object.fromEntries(roles.map((r) => [r.name, r.id]));


    return (
        <div>
            <SiteHeader topic="Assign Roles to Users" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <div className="grid grid-cols-1 gap-4 px-4 lg:px-6">
                            <Card className="@container/card">
                                <CardHeader className="flex items-center justify-between">
                                    <CardTitle className="text-xl">Assign Role</CardTitle>
                                    <Button size="sm" variant="outline" onClick={fetchUsersAndRoles} disabled={loading}>
                                        <IconRefresh className="mr-2 size-4" /> {loading ? "Loading..." : "Refresh"}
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
                                                            currentRoles={(user.roles ?? []).map(
                                                                (name) => roleMap[name] ?? ""
                                                            )}
                                                            availableRoles={roles}
                                                            onSubmit={async (userId, selectedRoleIds) => {
                                                                await AssignmentService.assignRoleToUser(userId, selectedRoleIds);
                                                                fetchUsersAndRoles();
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
    );
}
