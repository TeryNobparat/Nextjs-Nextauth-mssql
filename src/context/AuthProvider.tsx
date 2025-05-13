"use client"

import { UserSignIn } from "@/interface/user"
import Cookies from "js-cookie"
import { jwtDecode } from "jwt-decode"
import { useRouter } from "next/navigation"
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react"

type DecodedJWT = {
    sub: string
    username: string
    roles: string[]
    permissions: string[]
    exp: number
}

interface AuthContextType {
    user: UserSignIn | null
    loading: boolean
    isAuthenticated: boolean
    login: (data: { access_token: string }) => void
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserSignIn | null>(null)
    const [loading, setLoading] = useState(true)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const router = useRouter()

    const logout = () => {
        Cookies.remove("auth_token")
        setUser(null)
        setIsAuthenticated(false)
        router.push("/login")
    }

    const login = ({ access_token }: { access_token: string }) => {
        try {
            const decoded = jwtDecode<DecodedJWT>(access_token)

            const userData: UserSignIn = {
                access_token,
                sub: decoded.sub,
                username: decoded.username,
                roles: decoded.roles,
                permissions: decoded.permissions,
            }

            console.log("Decoded JWT:", decoded)

            Cookies.set("auth_token", access_token)
            setUser(userData)
            setIsAuthenticated(true)
            router.push("/dashboard")
        } catch (err) {
            console.error("Failed to decode JWT:", err)
        }
    }

    useEffect(() => {
        const token = Cookies.get("auth_token")
        if (!token) {
            setLoading(false)
            return
        }

        try {
            const decoded = jwtDecode<DecodedJWT>(token)
            const isExpired = decoded.exp * 1000 < Date.now()

            if (isExpired) {
                logout()
                return
            }

            setUser({
                access_token: token,
                sub: decoded.sub,
                username: decoded.username,
                roles: decoded.roles,
                permissions: decoded.permissions,
            })
            setIsAuthenticated(true)
        } catch (err) {
            console.error("Invalid token:", err)
            logout()
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <AuthContext.Provider
            value={{ user, loading, isAuthenticated, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
}

