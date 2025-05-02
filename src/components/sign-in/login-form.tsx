"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/AuthProvider"
import { cn } from "@/lib/utils"
import axios from "axios"
import { useState } from "react"


export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');


  const { login } = useAuth()
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

  console.log(`${BASE_URL}/authentication/Signin`)

  const handlesubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const data = {
        username,
        password
      }
      console.log(data)
      const res = await axios.post(`${BASE_URL}/authentication/Signin`, data)
      const resData = res.data
      resData.access_token ? login(resData) : console.error("No access token received.");

    } catch (error) {
      axios.isAxiosError(error) ? console.error("Axios error:", error.response?.data) : console.error("Unknown error:", error);
    }

  }


  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Fa Sign In</CardTitle>
          <CardDescription>
            Wellcome back to Fa system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlesubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">Username</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="0xxxxx"
                  required
                  onBlur={(e) => {
                    setUsername(e.target.value)
                  }}
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required onBlur={(e) => {
                  setPassword(e.target.value)
                }} />
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                  Login
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <a href="#" className="underline underline-offset-4">
                Sign up
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
