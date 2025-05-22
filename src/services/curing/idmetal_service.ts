import api from "@/lib/curing-client"

export interface IdMetal {
    PressNo: string
    ID_Metal: string
    Size: string
}

export interface IdMetalStatusUpdate {
    TyreSize: string
    IDMetal: string
    Flg: string
    UserScan: string
}


export const IdMetalService = {
    async getIdmetal(press_no: string) {
        const res = await api.get(`/api/v1/idmetal/${press_no}/getIDMetal`)
        return res.data
    },
    async updateStatusIdmetal(press_no: string, data: object) {
        const res = await api.put(`/api/v1/idmetal/${press_no}/update-idmetalchange`, data);
        return res.data;
    }


}
