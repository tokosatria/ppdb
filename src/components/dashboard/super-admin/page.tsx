'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DashboardHeader } from './DashboardHeader'
import { StatsCards } from './StatsCards'
import { AdminRequestsTable } from './AdminRequestsTable'
import { EmptyState } from './EmptyState'
import { LoadingState } from './LoadingState'
import { AdminRequest } from '@/lib/types'

export function SuperAdminDashboard() {
  const router = useRouter()
  const supabase = createClient()

  const [stats, setStats] = useState({
    totalSchools: 0,
    pendingRequests: 0,
    approvedRequests: 0,
    rejectedRequests: 0,
  })

  const [requests, setRequests] = useState<AdminRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [processingId, setProcessingId] = useState<string | null>(null)

  useEffect(() => {
    checkAuth()
    fetchData()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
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
      router.push('/dashboard/school-admin')
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const fetchData = async () => {
    try {
      setLoading(true)

      // Get stats
      const [schoolsCount, pendingCount, approvedCount, rejectedCount] = await Promise.all([
        supabase.from('schools').select('id', { count: 'exact', head: true }),
        supabase.from('admin_requests').select('id', { count: 'exact', head: true }).eq('status', 'PENDING'),
        supabase.from('admin_requests').select('id', { count: 'exact', head: true }).eq('status', 'APPROVED'),
        supabase.from('admin_requests').select('id', { count: 'exact', head: true }).eq('status', 'REJECTED'),
      ])

      setStats({
        totalSchools: schoolsCount.count || 0,
        pendingRequests: pendingCount.count || 0,
        approvedRequests: approvedCount.count || 0,
        rejectedRequests: rejectedCount.count || 0,
      })

      // Get all admin requests
      const { data: requests } = await supabase
        .from('admin_requests')
        .select('*')
        .order('created_at', { ascending: false })

      // Convert status to UPPERCASE
      setRequests((requests || []).map(req => ({
        ...req,
        status: (req.status as string).toUpperCase() as 'PENDING' | 'APPROVED' | 'REJECTED'
      })))

    } catch (error) {
      // Error silently handled
    } finally {
      setLoading(false)
    }
  }

  const getRequestData = (requestId: string): AdminRequest | null => {
    return requests.find(req => req.id === requestId) || null
  }

  const handleApprove = async (requestId: string, password: string) => {
    try {
      setProcessingId(requestId)

      const response = await fetch('/api/admin-request/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          action: 'APPROVE',
          password,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Gagal menyetujui permintaan')
      }

      await fetchData()
    } catch (error: any) {
      alert(error.message || 'Gagal memproses permintaan')
      throw error // Re-throw to prevent modal from closing on error
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async (requestId: string) => {
    try {
      setProcessingId(requestId)

      // Update request to REJECTED
      await supabase
        .from('admin_requests')
        .update({
          status: 'REJECTED',
          reviewed_by: (await supabase.auth.getUser()).data.user?.id,
          reviewed_at: new Date().toISOString()
        })
        .eq('id', requestId)

      await fetchData()
    } catch (error) {
      alert('Gagal memproses permintaan')
    } finally {
      setProcessingId(null)
    }
  }

  if (loading) {
    return <LoadingState />
  }

  return (
    <>
      <DashboardHeader onLogout={handleLogout} />

      {/* Statistics Cards */}
      <StatsCards
        totalSchools={stats.totalSchools}
        pendingRequests={stats.pendingRequests}
        approvedRequests={stats.approvedRequests}
        rejectedRequests={stats.rejectedRequests}
      />

      {/* Admin Requests Table */}
      <Card className="card-3d">
        <CardHeader>
          <CardTitle className="text-xl text-slate-900 dark:text-slate-100">
            Permintaan Admin Sekolah
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            Review dan setujui permintaan akses admin sekolah
          </CardDescription>
        </CardHeader>
        <CardContent>
          {requests.length === 0 ? (
            <EmptyState />
          ) : (
            <AdminRequestsTable
              requests={requests}
              processingId={processingId}
              onApprove={handleApprove}
              onReject={handleReject}
              getRequestData={getRequestData}
            />
          )}
        </CardContent>
      </Card>
    </>
  )
}
