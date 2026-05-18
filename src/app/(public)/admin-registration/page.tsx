'use client'

import { useState } from 'react'
import Link from 'next/link'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

import {
  AlertCircle,
  Loader2,
  CheckCircle,
  ArrowLeft,
  School,
  User,
  Mail,
  Phone,
} from 'lucide-react'

export default function AdminRegistrationPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    npsn: '',
    nama_sekolah: '',
    nama_lengkap: '',
    email: '',
    no_hp: '',
    username_desired: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin-request/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Gagal mengirim permintaan')
      }

      setSuccess(true)
    } catch (err: any) {
      console.error('Submit error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // SUCCESS PAGE
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white p-4">
        <Card className="max-w-md w-full card-3d p-1">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="logo-3d w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>

            <h2 className="text-3xl font-bold text-green-700 mb-4">
              Permintaan Terkirim!
            </h2>

            <p className="text-gray-600 mb-6 text-lg">
              Terima kasih! Permintaan pendaftaran admin sekolah Anda telah kami
              terima. Tim kami akan mereview permintaan Anda dalam waktu 1-3
              hari kerja.
            </p>

            <Link href="/" className="block">
              <Button
                className="btn-3d btn-3d-green text-white font-bold w-full h-14 text-lg"
                size="lg"
              >
                <ArrowLeft className="mr-2 h-5 w-5" />
                Kembali ke Beranda
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  // MAIN FORM
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-pink-50 py-12 px-4">
      <div className="container mx-auto max-w-2xl">

        {/* HEADER */}
        <div className="text-center mb-8">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Beranda
            </Button>
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Daftar Admin Sekolah
          </h1>

          <p className="text-gray-600 text-lg">
            Daftarkan sekolah Anda untuk bergabung dengan platform PPDB kami
          </p>
        </div>

        <Card className="card-3d p-1">

          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="logo-3d w-16 h-16 rounded-2xl flex items-center justify-center">
                <School className="h-8 w-8 text-white" />
              </div>
            </div>

            <CardTitle className="text-2xl font-bold text-green-700 text-center">
              Formulir Pendaftaran Admin
            </CardTitle>

            <CardDescription className="text-center">
              Lengkapi data di bawah ini untuk mengajukan permintaan akses admin
            </CardDescription>
          </CardHeader>

          <CardContent>

            <form onSubmit={handleSubmit} className="space-y-6">

              {error && (
                <Alert
                  variant="destructive"
                  className="border-2 border-red-300 bg-red-50"
                >
                  <AlertCircle className="h-4 w-4" />

                  <AlertDescription className="font-medium">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* DATA SEKOLAH */}
              <div className="space-y-4 p-5 bg-gradient-to-r from-green-50 to-white rounded-xl border-2 border-green-200 shadow-md">

                <h3 className="font-bold text-green-700 flex items-center gap-2 text-lg">
                  <School className="h-5 w-5" />
                  Data Sekolah
                </h3>

                <div>
                  <Label htmlFor="npsn">
                    NPSN Sekolah
                  </Label>

                  <Input
                    id="npsn"
                    value={formData.npsn}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        npsn: e.target.value,
                      })
                    }
                    placeholder="12345678"
                    required
                    maxLength={8}
                    className="input-3d mt-1 h-11"
                  />
                </div>

                <div>
                  <Label htmlFor="nama_sekolah">
                    Nama Sekolah
                  </Label>

                  <Input
                    id="nama_sekolah"
                    value={formData.nama_sekolah}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nama_sekolah: e.target.value,
                      })
                    }
                    placeholder="PAUD Ceria Mandiri"
                    required
                    className="input-3d mt-1 h-11"
                  />
                </div>

              </div>

              {/* DATA ADMIN */}
              <div className="space-y-4 p-5 bg-gradient-to-r from-pink-50 to-white rounded-xl border-2 border-pink-200 shadow-md">

                <h3 className="font-bold text-pink-700 flex items-center gap-2 text-lg">
                  <User className="h-5 w-5" />
                  Data Admin
                </h3>

                <div>
                  <Label htmlFor="nama_lengkap">
                    Nama Lengkap
                  </Label>

                  <Input
                    id="nama_lengkap"
                    value={formData.nama_lengkap}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nama_lengkap: e.target.value,
                      })
                    }
                    placeholder="Nama lengkap"
                    required
                    className="input-3d mt-1 h-11"
                  />
                </div>

                <div>
                  <Label htmlFor="email">
                    Email
                  </Label>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      placeholder="admin@sekolah.com"
                      required
                      className="input-3d mt-1 pl-12 h-11"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="no_hp">
                    Nomor HP
                  </Label>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                    <Input
                      id="no_hp"
                      type="tel"
                      value={formData.no_hp}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          no_hp: e.target.value,
                        })
                      }
                      placeholder="08xxxxxxxxxx"
                      required
                      className="input-3d mt-1 pl-12 h-11"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="username_desired">
                    Username
                  </Label>

                  <Input
                    id="username_desired"
                    value={formData.username_desired}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        username_desired: e.target.value,
                      })
                    }
                    placeholder="username_login"
                    required
                    pattern="[a-zA-Z0-9_]+"
                    className="input-3d mt-1 h-11"
                  />
                </div>

              </div>

              {/* INFO */}
              <Alert className="bg-yellow-50 border-2 border-yellow-200">
                <AlertCircle className="h-4 w-4 text-yellow-600" />

                <AlertDescription className="text-yellow-800">
                  Setelah formulir dikirim, tim kami akan mereview permintaan
                  Anda.
                </AlertDescription>
              </Alert>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-pink-500 hover:bg-pink-600 disabled:opacity-70 text-white rounded-lg font-bold transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Memproses...
                  </span>
                ) : (
                  'Kirim Permintaan'
                )}
              </button>

            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}