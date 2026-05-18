'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, Loader2, LogIn, User, Lock } from 'lucide-react'

export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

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

  return (
    <Card className="w-full max-w-md mx-auto card-3d p-1">
      <CardHeader className="space-y-2 pb-6">
        <div className="flex justify-center mb-4">
          <div className="logo-3d w-16 h-16 rounded-2xl flex items-center justify-center">
            <LogIn className="h-8 w-8 text-white" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-center text-green-700">
          Login Admin
        </CardTitle>
        <CardDescription className="text-center text-gray-600">
          Masuk ke dashboard PPDB sekolah Anda
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <Alert variant="destructive" className="border-2 border-red-300 bg-red-50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="font-medium">{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <User className="h-4 w-4 text-green-600" />
              Email
            </label>
            <Input
              type="email"
              placeholder="admin@sekolah.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-3d h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Lock className="h-4 w-4 text-green-600" />
              Password
            </label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input-3d h-12 text-base"
            />
          </div>

          <Button
            type="submit"
            className="btn-3d btn-3d-green text-white font-bold w-full h-12 text-base"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-5 w-5" />
                Login
              </>
            )}
          </Button>

          <div className="text-center pt-6 border-t-2 border-gray-200">
            <p className="text-sm text-gray-600 mb-4">
              Belum punya akun admin sekolah?
            </p>
            <Link href="/admin-registration" className="block">
              <Button
                type="button"
                className="btn-3d btn-3d-pink text-white font-semibold w-full h-12"
              >
                Daftar Admin Sekolah
              </Button>
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
