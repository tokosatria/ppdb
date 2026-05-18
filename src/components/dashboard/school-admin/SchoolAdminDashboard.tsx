'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, LogOut, Search } from 'lucide-react'
import { Registration, Statistics } from '@/lib/types'
import { createClient } from '@/lib/supabase/client'
import {
  DashboardHeader,
  StatisticsCards,
  FilterControls,
  RegistrationsTable,
  EmptyState,
  LoadingState,
  ExportButton,
  QRDonationCard,
} from './'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface SchoolAdminDashboardProps {
  userNpsn?: string
  schoolName?: string
}

export function SchoolAdminDashboard({ userNpsn, schoolName }: SchoolAdminDashboardProps) {
  const router = useRouter()
  const supabase = createClient()
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [statistics, setStatistics] = useState<Statistics | null>(null)
  const [loading, setLoading] = useState(true)
  const [exportLoading, setExportLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [regsResponse, statsResponse] = await Promise.all([
        fetch('/api/registrations'),
        fetch('/api/registrations/statistics'),
      ])

      if (regsResponse.ok) {
        const data = await regsResponse.json()
        setRegistrations(data.registrations || [])
      }

      if (statsResponse.ok) {
        const data = await statsResponse.json()
        setStatistics(data.statistics)
      }
    } catch (err) {
      setError('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    setExportLoading(true)
    try {
      const response = await fetch('/api/registrations/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!response.ok) {
        throw new Error('Gagal mengekspor data')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `ppdb_export_${new Date().toISOString().split('T')[0]}.xlsx`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setExportLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const filteredRegistrations = registrations.filter(reg =>
    reg.nama_lengkap.toLowerCase().includes(searchQuery.toLowerCase()) ||
    reg.nomor_pendaftaran.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const isDataComplete = (reg: Registration): boolean => {
    const requiredFields = [
      reg.nama_lengkap,
      reg.alamat,
      reg.nama_ibu_kandung,
      reg.no_hp_ibu,
    ]
    return requiredFields.every(field => field && field.trim() !== '')
  }

  if (loading) {
    return <LoadingState />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Kembali
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Dashboard Admin Sekolah
              </h1>
              {schoolName && (
                <p className="text-sm text-gray-600">{schoolName}</p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <ExportButton onExport={handleExport} loading={exportLoading} />
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            {/* Statistics */}
            {statistics && (
              <div className="lg:col-span-3">
                <StatisticsCards statistics={statistics} />
              </div>
            )}

            {/* QR Donation Card */}
            <div className="lg:col-span-1">
              <QRDonationCard />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {/* Registrations Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Data Pendaftar PPDB</CardTitle>
                  <CardDescription>
                    Kelola data pendaftaran peserta didik baru
                  </CardDescription>
                </div>
                <FilterControls
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              </div>
            </CardHeader>
            <CardContent>
              {filteredRegistrations.length === 0 && !searchQuery ? (
                <EmptyState />
              ) : filteredRegistrations.length === 0 && searchQuery ? (
                <EmptyState message="Tidak ada data yang cocok dengan pencarian" />
              ) : (
                <RegistrationsTable
                  registrations={filteredRegistrations}
                  isDataComplete={isDataComplete}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
