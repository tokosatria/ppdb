import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, LogOut } from 'lucide-react'

interface DashboardHeaderProps {
  onLogout: () => Promise<void>
}

export function DashboardHeader({ onLogout }: DashboardHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          Dashboard Super Admin
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Kelola sekolah dan permintaan akses admin sekolah
        </p>
      </div>
      <div className="flex gap-2">
        <Link href="/">
          <Button
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </Button>
        </Link>
        <Button
          variant="destructive"
          onClick={onLogout}
          className="flex items-center gap-2"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  )
}
