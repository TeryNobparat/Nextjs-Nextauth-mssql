"use client"

import { Button } from "@/components/ui/button"
import { IconAlertTriangle } from "@tabler/icons-react"
import { useRouter } from "next/navigation"

export default function UnauthorizedPage() {
    const router = useRouter()

    return (
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 text-center px-4">
            <div className="flex flex-col items-center gap-4">
                <IconAlertTriangle className="size-12 text-destructive" />
                <h1 className="text-2xl font-semibold">Access Denied</h1>
                <p className="text-muted-foreground max-w-md">
                    You do not have permission to view this page. Please contact your administrator if you believe this is an error.
                </p>
            </div>
            <Button variant="outline" onClick={() => router.push("/dashboard")}>Go to Home</Button>
        </div>
    )
}
