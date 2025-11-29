import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { getData } from '@/context/userContext'


const Login = () => {
  const {setUser} = getData()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(formData)
    try {
      setIsLoading(true)
      const res = await axios.post(`https://authentication-app-pavx.onrender.com/user/login`, formData, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      })
      if (res.data.success) {
        navigate("/")
        setUser(res.data.user)
        localStorage.setItem("accessToken", res.data.accessToken)
        toast.success(res.data.message)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='relative w-full h-screen md:h-[760px] bg-green-100 overflow-hidden'>
      <div className="min-h-screen flex flex-col to-muted/20">
        <div className="flex flex-1 items-center justify-center p-4">
          <div className="w-full flex flex-col items-center justify-center max-w-md space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-green-600">Login into your account</h1>
              <p className="text-gray-600">Start organizing your thoughts and ideas today.</p>
            </div>

            <Card className="w-full max-w-sm">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl text-green-600 text-center">Login</CardTitle>
                <CardDescription className="text-center">
                  Login into your account to get started with Notes App
                </CardDescription>
              </CardHeader>
              <CardContent>

                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      id="email"
                      type="email"
                      placeholder="example@gmail.com"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className='flex items-center justify-between'>
                      <Label htmlFor="password">Password</Label>
                      <Link className='text-sm text-gray-600' to={"/forgot-password"}>Forgot your password?</Link>
                    </div>
                    <div className="relative">
                      <Input
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        id="password"
                        placeholder="Enter your password"
                        type={showPassword ? "text" : "password"} required />
                      <Button
                        size="sm"
                        disabled={isLoading}
                        onClick={() => setShowPassword(!showPassword)} variant="ghost"
                        className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent">
                        {
                          showPassword ? <EyeOff className='h-4 w-4 text-gray-600' /> : <Eye className='h-4 w-4 text-gray-600' />
                        }
                      </Button>
                    </div>
                  </div>
                </div>

              </CardContent>
              <CardFooter className="flex-col gap-2">
                <Button onClick={handleSubmit} type="submit" className="w-full bg-green-600 hover:bg-green-500">
                  {
                    isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Logging into your account...
                      </>
                    ) : "Login"
                  }
                </Button>
              </CardFooter>
            </Card>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
