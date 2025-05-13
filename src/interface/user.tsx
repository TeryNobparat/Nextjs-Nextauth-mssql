export interface UserSignIn {
    access_token: string
    sub: string
    username: string
    roles: string[]
    permissions: string[]
}