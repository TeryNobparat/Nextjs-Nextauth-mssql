"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { UserRegister, UserService } from "@/services/user_service"
import Link from "next/link"
import { useState } from "react"

export function RegisterForm({ className, ...props }: React.ComponentProps<"div">) {
    const [form, setForm] = useState<UserRegister>({
        username: "",
        full_name: "",
        table_tel: "",
        fast_tel: "",
        email: "",
        password: "",
        is_active: false,
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm({ ...form, [name]: value })
    }

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await UserService.register(form)
            console.log("Register success:", res)
        } catch (error) {
            console.error("Register failed:", error)
        }
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>Fa Sign Up</CardTitle>
                    <CardDescription>Create a new account to access the system</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleRegister} className="flex flex-col gap-6">
                        {[
                            { label: "Username", name: "username", placeholder: "0xxxxx" },
                            { label: "Full Name", name: "full_name" },
                            { label: "Table Tel", name: "table_tel" },
                            { label: "Fast Tel", name: "fast_tel" },
                            { label: "Email", name: "email", type: "email" },
                            { label: "Password", name: "password", type: "password" },
                        ].map((field) => (
                            <div className="grid gap-3" key={field.name}>
                                <Label htmlFor={field.name}>{field.label}</Label>
                                <Input
                                    id={field.name}
                                    name={field.name}
                                    type={field.type || "text"}
                                    placeholder={field.placeholder}
                                    value={form[field.name as keyof UserRegister] as string}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        ))}
                        <Button type="submit" className="w-full">
                            Register
                        </Button>
                        <div className="mt-4 text-center text-sm">
                            Already have an account?{" "}
                            <Link href="/login" className="underline underline-offset-4">Sign in</Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
