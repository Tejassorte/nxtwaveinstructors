'use client'

import { useState, FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface LoginPageProps {
  setIsLoggedIn: (value: boolean) => void
}

export default function LoginPage({ setIsLoggedIn }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    const instructor = {
      email,
      name: email.split('@')[0],
      loginTime: new Date().toISOString(),
    }

    localStorage.setItem('instructor', JSON.stringify(instructor))
    setIsLoggedIn(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <CardHeader className="space-y-2 border-b">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
              NW
            </div>
          </div>
          <CardTitle className="text-2xl">NxtWave Instructor Portal</CardTitle>
          <CardDescription>Sign in to your instructor account</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email Address</label>
              <Input
                type="email"
                placeholder="instructor@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10"
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full h-10 bg-primary hover:bg-primary/90">
              Sign In
            </Button>
          </form>
          <div className="mt-6 pt-6 border-t">
            <p className="text-xs text-muted-foreground text-center">Demo Credentials</p>
            <p className="text-xs text-muted-foreground text-center mt-1">Email: demo@nxtwave.com | Password: any</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
