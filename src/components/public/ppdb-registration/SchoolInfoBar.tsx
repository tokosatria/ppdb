import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { School } from '@/lib/types'

interface SchoolInfoBarProps {
  school: School
}

export function SchoolInfoBar({ school }: SchoolInfoBarProps) {
  return (
    <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-4 sticky top-0 z-40 shadow-lg border-b-4 border-green-800">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl">🌱</span>
          </div>
          <div>
            <h2 className="font-bold text-lg">{school.nama_sekolah}</h2>
            <p className="text-green-100 text-sm">NPSN: {school.npsn}</p>
          </div>
        </div>
        <Link href="/">
        <Button
          variant="outline"
          className="btn-3d btn-3d-orange text-white font-bold w-full h-14 text-base shadow-lg hover:scale-[1.02] transition-transform"
        >
          Ganti Sekolah
        </Button>
        </Link>
      </div>
    </div>
  )
}
