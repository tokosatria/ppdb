'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

import {
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  LogOut,
  ArrowLeft,
  Loader2,
} from 'lucide-react'

import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'

type AdminRequest = {
  id: string
  npsn: string
  nama_sekolah: string
  nama_lengkap: string
  email: string
  no_hp: string
  username_desired: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  created_at: string
}

export default function SuperAdminDashboard() {
  const router = useRouter()
  const supabase = createClient()

  const [stats, setStats] = useState({
    totalSchools: 0,
    PENDINGRequests: 0,
  })

  const [requests, setRequests] = useState<AdminRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [processingId, setProcessingId] = useState<string | null>(null)

  // DIALOG STATE
  const [approveDialogOpen, setApproveDialogOpen] = useState(false)
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)
  const [password, setPassword] = useState('')

  useEffect(() => {
    checkAuth()
    fetchData()
  }, [])

  const checkAuth = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

if (profile?.role !== 'SUPER_ADMIN') {
  router.push('/login')
  return
}
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const fetchData = async () => {
    try {
      setLoading(true)

      const [schoolsCount, pendingCount] = await Promise.all([
        supabase.from('schools').select('id', {
          count: 'exact',
          head: true,
        }),

        supabase
          .from('admin_requests')
          .select('id', {
            count: 'exact',
            head: true,
          })
          .eq('status', 'PENDING'),
      ])

      setStats({
        totalSchools: schoolsCount.count || 0,
        PENDINGRequests: pendingCount.count || 0,
      })

      const { data: requests } = await supabase
        .from('admin_requests')
        .select('*')
        .order('created_at', { ascending: false })

      setRequests(
        (requests || []).map((req) => ({
          ...req,
          status: (req.status as string).toUpperCase() as
            | 'PENDING'
            | 'APPROVED'
            | 'REJECTED',
        }))
      )
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  // OPEN APPROVE DIALOG
  const openApproveDialog = (requestId: string) => {
    setSelectedRequestId(requestId)
    setPassword('')
    setApproveDialogOpen(true)
  }

  // APPROVE REQUEST
  const handleApprove = async () => {
    try {
      if (!selectedRequestId) return

      if (!password || password.length < 6) {
        alert('Password minimal 6 karakter')
        return
      }

      setProcessingId(selectedRequestId)

      // 1. Ambil token session (SAMA PERSIS KAYAK DOWNLOAD ZIP)
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session?.access_token) {
        alert('Sesi anda telah habis, silakan login ulang.')
        return
      }

      // 2. Kirim token lewat header
      const response = await fetch('/api/admin-request/approve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`, // <-- TAMBAHKAN INI
        },
        body: JSON.stringify({
          requestId: selectedRequestId,
          action: 'APPROVE',
          password,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Gagal approve request')
      }

      setApproveDialogOpen(false)
      setSelectedRequestId(null)
      setPassword('')

      await fetchData()

      alert('Berhasil approve admin sekolah')
    } catch (error: any) {
      console.error(error)
      alert(error.message)
    } finally {
      setProcessingId(null)
    }
  }

  // REJECT REQUEST
  const handleReject = async (requestId: string) => {
    try {
      setProcessingId(requestId)

      await supabase
        .from('admin_requests')
        .update({
          status: 'REJECTED',
          reviewed_by: (await supabase.auth.getUser()).data.user?.id,
          reviewed_at: new Date().toISOString(),
        })
        .eq('id', requestId)

      await fetchData()
    } catch (error) {
      console.error(error)
      alert('Gagal reject request')
    } finally {
      setProcessingId(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <Navbar />

        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-green-600" />
        </main>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Dashboard Super Admin
            </h1>

            <p className="text-slate-600 dark:text-slate-400">
              Kelola sekolah dan permintaan akses admin sekolah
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Total Sekolah</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">
                {stats.totalSchools}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Permintaan Pending</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">
                {stats.PENDINGRequests}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Permintaan Admin Sekolah</CardTitle>

            <CardDescription>
              Review dan approve admin sekolah
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
            <Table className="min-w-[700px]">
              <TableHeader>
                <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Sekolah</TableHead>
                <TableHead>NPSN</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {requests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <Badge
                      className={
                        request.status === 'PENDING'
                          ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100'
                          : request.status === 'APPROVED'
                          ? 'bg-green-100 text-green-800 hover:bg-green-100'
                          : 'bg-red-100 text-red-800 hover:bg-red-100'
                      }
                    >
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{request.nama_sekolah}</TableCell>
                  <TableCell>{request.npsn}</TableCell>
                  <TableCell>{request.nama_lengkap}</TableCell>
                  <TableCell>{request.email}</TableCell>
                  <TableCell className="text-right">
                    {request.status === 'PENDING' && (
                      <div className="flex gap-2 justify-end flex-wrap">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => openApproveDialog(request.id)}
                          disabled={processingId === request.id}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </Button>

                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleReject(request.id)}
                          disabled={processingId === request.id}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
                ))}
              </TableBody>
            </Table>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* DIALOG PASSWORD */}
      <Dialog
        open={approveDialogOpen}
        onOpenChange={setApproveDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Buat Password Admin</DialogTitle>

            <DialogDescription>
              Password ini akan digunakan admin sekolah untuk login.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label>Password</Label>

            <Input
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setApproveDialogOpen(false)}
              className="w-full sm:w-auto"
            >
              Batal
            </Button>

            <Button
              onClick={handleApprove}
              disabled={processingId !== null}
              className="w-full sm:w-auto"
            >
              {processingId ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Approve'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}