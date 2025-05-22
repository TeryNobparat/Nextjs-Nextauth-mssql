import axios from "axios"
import Cookies from "js-cookie"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_CURING_URL || "http://localhost:8100"

const axiosClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
})

// ✅ Intercept request: เพิ่ม Authorization จาก cookie
axiosClient.interceptors.request.use(
    (config) => {
        const token = Cookies.get("auth_token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        console.log("➡️ Request:", config.method?.toUpperCase(), config.url)
        return config
    },
    (error) => {
        console.error("❌ Request Error:", error)
        return Promise.reject(error)
    }
)

// ✅ Intercept response: handle 401 และ log
axiosClient.interceptors.response.use(
    (response) => {
        console.log("✅ Response:", response.status, response.config.url)
        return response
    },
    (error) => {
        if (error.response?.status === 401) {
            console.warn("🔒 Unauthorized! Redirecting to login...")
            Cookies.remove("auth_token")
            window.location.href = "/login"
        }
        console.error("❌ Response Error:", error)
        return Promise.reject(error)
    }
)

export default axiosClient
