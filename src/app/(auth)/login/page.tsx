'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import Link from 'next/link'
import Image from 'next/image'
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      setError('Email harus diisi')
      return
    }

    if (!password.trim()) {
      setError('Password harus diisi')
      return
    }

    setError('')
    setLoading(true)

    try {
      // Login ke Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        throw new Error(error.message)
      }

      const user = data.user

      if (!user) {
        throw new Error('User tidak ditemukan')
      }

      // Ambil role user dari tabel users
      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profileError || !profile) {
        throw new Error('Data user tidak ditemukan')
      }

      // Redirect sesuai role
      if (profile.role === 'SUPER_ADMIN') {
        router.push('/dashboard/super-admin')
      } else if (profile.role === 'SCHOOL_ADMIN') {
        router.push('/dashboard/school-admin')
      } else {
        throw new Error('Role tidak valid')
      }
    } catch (err: any) {
      console.error('Login error:', err)
      setError(err.message || 'Terjadi kesalahan saat login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 via-white to-yellow-50">
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              ← Kembali
            </button>

            <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 overflow-hidden rounded-xl border border-green-100 bg-white shadow-sm">
              <Image
                src="/logo.png"
                alt="Logo PPDB"
                fill
                sizes="48px"
                className="object-contain p-1"
                priority
              />
            </div>
              <div>
                <h1 className="font-bold text-lg text-green-700">
                  PPDB PAUD/TK/RA
                </h1>

                <p className="text-xs text-gray-500">
                  Login Admin Sekolah
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8">
          <div className="text-center space-y-4 mb-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Login Admin
              </h2>

              <p className="text-base text-gray-600">
                Masuk untuk mengelola data pendaftaran PPDB
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-300 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            {/* EMAIL */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-gray-700 block"
              >
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                  className="w-full pl-10 h-12 text-base border-2 border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none px-3"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-semibold text-gray-700 block"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                  className="w-full pl-10 pr-10 h-12 text-base border-2 border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none px-3"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 text-lg font-bold bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white rounded-lg transition-colors"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Sedang Login...
                </span>
              ) : (
                'Login'
              )}
            </button>

            {/* REGISTER */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Belum punya akun admin sekolah?{' '}
                <button
                  type="button"
                  onClick={() => {
                    alert('Halaman pendaftaran admin akan segera dibuat!')
                  }}
                  className="text-green-600 hover:text-green-700 font-semibold hover:underline"
                >
                  Daftar Admin Sekolah
                </button>
              </p>
            </div>
          </form>
        </div>
      </main>

      <footer className="mt-auto bg-white border-t">
        <div className="container mx-auto px-4 py-1 text-center">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} PPDB PAUD/TK/RA.
            Semua hak dilindungi.
          </p>
        </div>
      </footer>
    </div>
  )
}