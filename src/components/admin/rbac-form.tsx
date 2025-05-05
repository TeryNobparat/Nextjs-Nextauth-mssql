"use client"
import { columns, Dataname } from "@/columns/role-columns"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TableList } from "./table-list-role"

const roleData: Dataname[] = [
    { id: "1", Roles: "Admin" },
    { id: "2", Roles: "User" },
]


export function RoleBaseComtrol() {

    return (
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-2">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Create Role</CardTitle>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="grid w-full items-center gap-2">
                            <Label htmlFor="name">Name</Label>
                            <div className="flex items-center space-x-4">
                                <Input id="name" placeholder="New Role" />
                                <Button>Create</Button>
                            </div>
                        </div>
                    </form>
                    <TableList data={roleData} columns={columns} />
                </CardContent>
            </Card>
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Create Permission</CardTitle>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="grid w-full items-center gap-2">
                            <Label htmlFor="name">Name</Label>
                            <div className="flex items-center space-x-4">
                                <Input id="name" placeholder="New Permission" />
                                <Button>Create</Button>
                            </div>
                        </div>
                    </form>
                    <TableList data={roleData} columns={columns} />
                </CardContent>
            </Card>
        </div>
    )
}
