import { jwtDecode } from "jwt-decode"
import { NextRequest, NextResponse } from "next/server"

interface DecodedJWT {
    roles: string[]
    exp: number
}

const protectedRoutes: Record<string, string[]> = {
    "/admin": ["Admin", "Gods"],
    "/dashboard": ["User", "Admin", "Gods"],
}

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl
    const token = request.cookies.get("auth_token")?.value

    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url))
    }

    try {
        const decoded = jwtDecode<DecodedJWT>(token)
        const isExpired = decoded.exp * 1000 < Date.now()
        if (isExpired) throw new Error("Token expired")

        for (const route in protectedRoutes) {
            if (pathname.startsWith(route)) {
                const allowedRoles = protectedRoutes[route]
                const hasAccess = decoded.roles.some((r) => allowedRoles.includes(r))
                if (!hasAccess) {
                    return NextResponse.redirect(new URL("/unauthorized", request.url))
                }
            }
        }
    } catch (error) {
        return NextResponse.redirect(new URL("/login", request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/admin/:path*", "/dashboard/:path*"],
}