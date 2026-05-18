import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, Clock, CheckCircle2, XCircle } from 'lucide-react'

interface StatsCardsProps {
  totalSchools: number
  pendingRequests: number
  approvedRequests?: number
  rejectedRequests?: number
}

export function StatsCards({
  totalSchools,
  pendingRequests,
  approvedRequests = 0,
  rejectedRequests = 0,
}: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="card-3d-hover border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950 dark:to-slate-900">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Total Sekolah
          </CardTitle>
          <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {totalSchools}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Sekolah terdaftar
          </p>
        </CardContent>
      </Card>

      <Card className="card-3d-hover border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-50 to-white dark:from-amber-950 dark:to-slate-900">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Permintaan Pending
          </CardTitle>
          <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {pendingRequests}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Menunggu persetujuan
          </p>
        </CardContent>
      </Card>

      <Card className="card-3d-hover border-l-4 border-l-green-500 bg-gradient-to-br from-green-50 to-white dark:from-green-950 dark:to-slate-900">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Permintaan Disetujui
          </CardTitle>
          <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {approvedRequests}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Sudah diproses
          </p>
        </CardContent>
      </Card>

      <Card className="card-3d-hover border-l-4 border-l-red-500 bg-gradient-to-br from-red-50 to-white dark:from-red-950 dark:to-slate-900">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Permintaan Ditolak
          </CardTitle>
          <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {rejectedRequests}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Ditolak
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
