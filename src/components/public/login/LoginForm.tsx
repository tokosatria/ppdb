'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import {
  LoginHeader,
  LoginErrorAlert,
  LoginFormFields,
  LoginSubmitButton,
  LoginFooter
} from './'

interface LoginFormData {
  email: string
  password: string
}

interface LoginResponse {
  success: boolean
  user?: any
  role?: string
  npsn?: string
  error?: string
}

export function LoginForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data: LoginResponse = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Login gagal')
      }

      // Redirect based on role
      if (data.role === 'SUPER_ADMIN') {
        router.push('/dashboard/super-admin')
      } else {
        router.push('/dashboard/school-admin')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEmailChange = (value: string) => {
    setFormData(prev => ({ ...prev, email: value }))
    if (error) setError('')
  }

  const handlePasswordChange = (value: string) => {
    setFormData(prev => ({ ...prev, password: value }))
    if (error) setError('')
  }

  return (
    <Card className="w-full max-w-md mx-auto card-3d p-1">
      <LoginHeader />

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <LoginErrorAlert error={error} />

          <LoginFormFields
            email={formData.email}
            password={formData.password}
            onEmailChange={handleEmailChange}
            onPasswordChange={handlePasswordChange}
            disabled={loading}
          />

          <LoginSubmitButton loading={loading} />

          <LoginFooter />
        </form>
      </CardContent>
    </Card>
  )
}
