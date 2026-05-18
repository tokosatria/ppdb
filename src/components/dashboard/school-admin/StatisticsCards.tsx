'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Statistics } from '@/lib/types'

interface StatisticsCardsProps {
  statistics: Statistics
}

export function StatisticsCards({ statistics }: StatisticsCardsProps) {
  return (
    <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="shadow-xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-white hover:shadow-2xl transition-all duration-300">
        <CardHeader className="pb-2">
          <CardDescription className="text-sm font-semibold text-green-700">Total Pendaftar</CardDescription>
          <CardTitle className="text-4xl font-bold text-green-600">{statistics.total_pendaftar}</CardTitle>
        </CardHeader>
      </Card>
      <Card className="shadow-xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-white hover:shadow-2xl transition-all duration-300">
        <CardHeader className="pb-2">
          <CardDescription className="text-sm font-semibold text-green-700">Data Lengkap</CardDescription>
          <CardTitle className="text-4xl font-bold text-green-600">
            {statistics.pendaftar_lengkap}
          </CardTitle>
        </CardHeader>
      </Card>
      <Card className="shadow-xl border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-white hover:shadow-2xl transition-all duration-300">
        <CardHeader className="pb-2">
          <CardDescription className="text-sm font-semibold text-yellow-700">Belum Lengkap</CardDescription>
          <CardTitle className="text-4xl font-bold text-yellow-600">
            {statistics.pendaftar_belum_lengkap}
          </CardTitle>
        </CardHeader>
      </Card>
      <Card className="shadow-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white hover:shadow-2xl transition-all duration-300">
        <CardHeader className="pb-2">
          <CardDescription className="text-sm font-semibold text-blue-700">Laki-laki / Perempuan</CardDescription>
          <CardTitle className="text-4xl font-bold text-blue-600">
            {statistics.pendaftar_laki_laki} / {statistics.pendaftar_perempuan}
          </CardTitle>
        </CardHeader>
      </Card>
    </div>
  )
}
