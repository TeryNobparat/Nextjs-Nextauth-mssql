
import axios from "axios"

export async function fetchSidebarMenu(token: string) {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL
    const res = await axios.get(`${BASE_URL}/api/v1/pages/my`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return res.data
}
