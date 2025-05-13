"use client"

import { useAuth } from "@/context/AuthProvider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

interface ProtectedPageProps {
    allowedRoles: string[]
    redirectTo?: string
}

export function ProtectedPage({ allowedRoles, redirectTo = "/unauthorized" }: ProtectedPageProps) {
    const { user, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && user && !user.roles.some((r) => allowedRoles.includes(r))) {
            router.push(redirectTo)
        }
    }, [user, loading, allowedRoles, router, redirectTo])

    return null
}
