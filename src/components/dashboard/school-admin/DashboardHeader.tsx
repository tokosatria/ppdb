'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft, LogOut, Download } from 'lucide-react'
import Link from 'next/link'

interface DashboardHeaderProps {
  schoolName?: string
  npsn?: string
  onLogout: () => void
  onExport?: () => void
  isExporting?: boolean
}

export function DashboardHeader({
  schoolName,
  npsn,
  onLogout,
  onExport,
  isExporting = false
}: DashboardHeaderProps) {
  return (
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
            {(schoolName || npsn) && (
              <p className="text-sm text-gray-600">
                {schoolName && <span>{schoolName}</span>}
                {schoolName && npsn && <span> • </span>}
                {npsn && <span>NPSN: {npsn}</span>}
              </p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          {onExport && (
            <Button variant="outline" onClick={onExport} disabled={isExporting}>
              <Download className="h-4 w-4 mr-2" />
              {isExporting ? 'Mengekspor...' : 'Export Excel'}
            </Button>
          )}
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
