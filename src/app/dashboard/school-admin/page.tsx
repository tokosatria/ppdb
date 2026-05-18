'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Users,
  Download,
  LogOut,
  ArrowLeft,
  Heart,
  ImageDown,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'
import * as XLSX from 'xlsx'

type School = {
  id: string
  npsn: string
  nama_sekolah: string
  alamat: string
  created_at: string
}

type Registration = {
  id: string
  nama_lengkap: string
  jenis_kelamin: string
  nama_ibu_kandung: string
  no_hp_ibu: string
  created_at: string
}

export default function SchoolAdminDashboard() {
  const router = useRouter()
  const supabase = createClient()

  const [school, setSchool] = useState<School | null>(null)
  const [totalRegistrations, setTotalRegistrations] = useState(0)
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)
  
  // TAMBAHKAN STATE DIALOG QR DI SINI
  const [qrDialogOpen, setQrDialogOpen] = useState(false)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    const { data: profile } = await supabase
      .from('users')
      .select('role, npsn')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'SCHOOL_ADMIN') {
      router.push('/login')
      return
    }

    if (!profile?.npsn) {
      alert('NPSN admin belum tersedia')
      return
    }

    await fetchData()
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  // FUNGSI INI DIPISAH: BUKA DIALOG DULU
  const openQrDialog = () => {
    setQrDialogOpen(true)
  }

  // FUNGSI INI UNTUK EKSEKUSI DOWNLOAD SEBENARNYA
  const handleDownloadQR = async () => {
    try {
      const response = await fetch('/QR-PPDB-PAUD.png')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'QR-Saweria-PPDB-PAUD.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      
      // Tutup dialog setelah berhasil download
      setQrDialogOpen(false)
    } catch (error) {
      console.error('Error downloading QR:', error)
      alert('Gagal mengunduh QR Code')
    }
  }

  const fetchData = async () => {
    try {
      setLoading(true)

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      const { data: profile } = await supabase
        .from('users')
        .select('npsn')
        .eq('id', user.id)
        .single()

      if (!profile?.npsn) {
        alert('NPSN admin belum tersedia')
        return
      }

      const { data: schoolData } = await supabase
        .from('schools')
        .select('*')
        .eq('npsn', profile.npsn)
        .single()

      setSchool(schoolData)

      const { count } = await supabase
        .from('registrations')
        .select('id', { count: 'exact', head: true })
        .eq('npsn', profile.npsn)

      setTotalRegistrations(count || 0)

      const { data: regData } = await supabase
        .from('registrations')
        .select('id, nama_lengkap, jenis_kelamin, nama_ibu_kandung, no_hp_ibu, created_at')
        .eq('npsn', profile.npsn)
        .order('created_at', { ascending: false })

      setRegistrations(regData || [])

    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadAll = async () => {
    try {
      // 1. Ambil token Supabase dari localStorage (standar Next.js Supabase)
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session?.access_token) {
        alert('Sesi anda telah habis, silakan login ulang.')
        return
      }

      // 2. Set loading (tambahkan state jika perlu, atau pakai state loading yang sudah ada)
      setLoading(true)

      // 3. Panggil API Backend kita
      const response = await fetch('/api/school-admin/download-all', {
        headers: {
          'Authorization': `Bearer ${session.access_token}`
        }
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error || 'Gagal mengunduh data')
      }

      // 4. Ubah response menjadi Blob (File) dan trigger download
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      
      // Ambil nama file dari header response
      const contentDisposition = response.headers.get('Content-Disposition')
      const fileNameMatch = contentDisposition?.match(/filename="(.+)"/)
      link.download = fileNameMatch ? fileNameMatch[1] : `PPDB_Lengkap_${school?.npsn}.zip`
      
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

    } catch (error: any) {
      console.error(error)
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {school?.nama_sekolah || 'Dashboard Sekolah'}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {school?.alamat || 'Kelola data pendaftaran PPDB'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <Button
              variant="outline"
              onClick={() => router.push('/')}
              className="flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali
            </Button>

            <Button
              variant="destructive"
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Total Pendaftar Card */}
          <div className="lg:col-span-2">
            <Card className="card-3d-hover border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-slate-900 h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Total Pendaftar
                </CardTitle>
                <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-bold text-slate-900 dark:text-slate-100">
                  {totalRegistrations}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  Data pendaftaran PPDB {school?.nama_sekolah}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* QR Saweria Card */}
          <Card className="card-3d bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 border-2 border-emerald-200 dark:border-emerald-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Heart className="h-6 w-6 text-red-500" />
                  Sawer Yu !
                </CardTitle>
              </div>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Biar Pengembang semangat buat fitur-fitur keren lainnya, Segelas kopi dari kamu sangat berarti untuk kami!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* QR Code Image - DIUBAH: onClick nya jadi openQrDialog */}
              <button
                onClick={openQrDialog}
                className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow-inner w-full cursor-pointer hover:ring-2 hover:ring-emerald-400 transition-all duration-200 group block"
                title="Klik untuk simpan QR"
              >
                <img
                  src="/QR-PPDB-PAUD.png"
                  alt="QR Saweria"
                  className="w-full aspect-square object-contain group-hover:scale-[1.02] transition-transform duration-200"
                />
              </button>

              {/* Tombol Simpan QR - DIUBAH: onClick nya jadi openQrDialog */}
              <Button
                onClick={openQrDialog}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2"
              >
                <ImageDown className="h-4 w-4" />
                Simpan QR DANA
              </Button>

              {/* Pesan */}
              <div className="bg-emerald-100 dark:bg-emerald-900/30 rounded-lg p-3">
                <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                  Segelas kopi yang anda donasikan akan menjadikan kami lebih semangat dalam membangun project ini, Semoga apa yang di berikan menjadi amal Jariyah bagi kita semua di kemudian Hari.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Registrations Table */}
        <Card className="card-3d">
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-xl text-slate-900 dark:text-slate-100">
                Data Pendaftaran PPDB
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Ringkasan data pendaftar (Unduh Excel untuk data lengkap)
              </CardDescription>
            </div>
            <Button
              onClick={handleDownloadAll}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 w-full md:w-auto flex items-center justify-center rounded-lg shadow-sm"
            >
              <Download className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">
                Download Data Lengkap (.ZIP)
              </span>
              <span className="sm:hidden">
                Download ZIP
              </span>
            </Button>
          </CardHeader>
          <CardContent>
            {registrations.length === 0 ? (
              <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-1">Belum ada pendaftaran</p>
                <p className="text-sm">Pendaftaran baru akan muncul di sini</p>
              </div>
            ) : (
              <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px] sticky top-0 bg-slate-50 dark:bg-slate-900 z-10">No</TableHead>
                      <TableHead className="min-w-[200px] sticky top-0 bg-slate-50 dark:bg-slate-900 z-10">Nama Lengkap</TableHead>
                      <TableHead className="min-w-[120px] sticky top-0 bg-slate-50 dark:bg-slate-900 z-10">Jenis Kelamin</TableHead>
                      <TableHead className="min-w-[200px] sticky top-0 bg-slate-50 dark:bg-slate-900 z-10">Nama Ibu</TableHead>
                      <TableHead className="min-w-[130px] sticky top-0 bg-slate-50 dark:bg-slate-900 z-10">No HP Ibu</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.map((registration, index) => (
                      <TableRow key={registration.id}>
                        <TableCell className="font-medium text-slate-500">{index + 1}</TableCell>
                        <TableCell className="font-semibold">{registration.nama_lengkap}</TableCell>
                        <TableCell>{registration.jenis_kelamin}</TableCell>
                        <TableCell>{registration.nama_ibu_kandung}</TableCell>
                        <TableCell>{registration.no_hp_ibu}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* DIALOG KONFIRMASI SAVE QR - DITAMBAHKAN DI SINI */}
      <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ImageDown className="h-5 w-5 text-emerald-600" />
              Simpan QR
            </DialogTitle>
            <DialogDescription>
              Segala Kebaikan sedekah Akan mendapatkan balasan langsung baik di Dunia dan Akhirat.
            </DialogDescription>
          </DialogHeader>
          
          <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-300 text-center">
              DANA: <span className="font-bold text-slate-900 dark:text-slate-100">QR-Saweria-PPDB-PAUD.png</span>
            </p>
          </div>

          <DialogFooter className="flex-row gap-2 sm:justify-end">
            <Button
              variant="outline"
              onClick={() => setQrDialogOpen(false)}
              className="flex-1 sm:flex-none"
            >
              Batal
            </Button>
            <Button
              onClick={handleDownloadQR}
              className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700"
            >
              <ImageDown className="h-4 w-4 mr-2" />
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}