"use client";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import React, { createContext, useContext, useState } from "react";

import { UserSignIn } from "@/components/interfaces/user";



interface AuthContextType {
    user: UserSignIn | null;
    loading: boolean;
    isAuthenticated: boolean;
    login: (data: UserSignIn) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserSignIn | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const router = useRouter();
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;


    const login = (data: UserSignIn) => {
        console.log(data)
        Cookies.set("auth_token", data.access_token);
        Cookies.set("temp_logging", JSON.stringify(data));
        router.push("/");
    };

    const logout = () => {
        Cookies.remove("auth_token");
        setUser(null);
        setIsAuthenticated(false);
        router.push("/login");
    };


    return (
        <AuthContext.Provider value={{ user, loading, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};