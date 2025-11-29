import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import axios from 'axios'
import { CheckCircle, Loader2 } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'

const ForgotPassword = () => {

    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const [email, setEmail] = useState("")
    const [isSubmitted, setIsSubmitted] = useState(false)
    const navigate = useNavigate()

    const handleForgotPassword = async(e)=>{
        e.preventDefault()
        try {
            setIsLoading(true)
            const res = await axios.post(`https://authentication-app-pavx.onrender.com/user/forgot-password` ,{email})
            if(res.data.success){
                navigate(`/verify-otp/${email}`)
                toast.success(res.data.message)
                setEmail("")
            }
        } catch (error) {
           console.log(error) 
        }finally{
            setIsLoading(false)
        }
    }

    return (
        <div className='relative w-full h-[760px] bg-green-100 overflow-hidden'>
            <div className="min-h-screen flex flex-col">
                {/* main content  */}
                <div className="flex-1 flex items-center justify-center p-4">
                    <div className="max-w-md w-full space-y-6">
                        <div className="text-center space-y-2">
                            <h1 className="text-3xl font-bold tracking-tight text-green-600">Rest your password</h1>
                            <p className="text-muted-foreground">Enter your email address and we'll send you instructions to reset your password</p>
                        </div>
                        <Card className="bg-white">
                            <CardHeader className="space-y-1">
                                <CardTitle className="text-2xl text-center text-green-600">Forgot Password</CardTitle>
                                <CardDescription className="text-center">
                                    {
                                        isSubmitted ? "Check your email for reset instructions" : "Enter your email address to receive a password reset link."
                                    }
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {
                                    error && (
                                        <Alert variant="destructive">
                                            <AlertDescription>{error}</AlertDescription>
                                        </Alert>
                                    )
                                }
                                {
                                    isSubmitted ? (
                                        <div className="py-6 flex flex-col items-center justify-center text-center">
                                            <div className="p-3 rounded-full bg-primary/10">
                                                <CheckCircle className='h-6 w-6 text-primary' />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-lg font-medium">Check your inbox</h3>
                                                <p className="text-muted-foreground">We've sent a password reset link to <span className="font-medium text-foreground">{email}</span></p>
                                                <p className="">
                                                    If you don't see the email, check your spam folder or{""} 
                                                    <button 
                                                       className='text-primary font-medium hover:underline'
                                                       onClick={()=> setIsSubmitted(false)}
                                                    >
                                                        Try again
                                                    </button>
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleForgotPassword} className='space-y-4'>
                                            <div className="space-y-2 text-gray-800 relative">
                                                 <Label>Email</Label>
                                                 <Input 
                                                   type="email"
                                                   placeholder="Enter your email address"
                                                   value={email}
                                                   onChange={(e)=> setEmail(e.target.value)}
                                                   required
                                                   disabled={isLoading}
                                                 />
                                            </div>
                                            <Button className="w-full bg-green-600 relative text-white hover:bg-green-500 cursor-pointer">
                                                {
                                                    isLoading ? (
                                                        <>
                                                          <Loader2 className='mr-2 h-4 w-4 animate-spin'/>
                                                          Sending reset link...
                                                        </>
                                                    ) : ("Send reset link")
                                                }
                                            </Button>
                                        </form>
                                    )
                                }
                            </CardContent>
                            <CardFooter className="flex justify-center">
                                 <p className="">
                                    Remember your password? {""}
                                    <Link to={"/login"} className="text-green-600 hover:underline font-medium relative">Sign in</Link>
                                 </p>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword
