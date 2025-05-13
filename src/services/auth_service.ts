// services/auth_service.ts
import axios from "axios"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export async function loginRequest(username: string, password: string) {
    const res = await axios.post(`${BASE_URL}/api/v1/authentication/Signin`, {
        username,
        password,
    })
    return res.data
}
