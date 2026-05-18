import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle } from 'lucide-react'

interface SuccessCardProps {
  registrationNumber: string
}

export function SuccessCard({ registrationNumber }: SuccessCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <Card className="max-w-md w-full card-3d p-1">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="logo-3d w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Pendaftaran Berhasil!
          </h2>
          <p className="text-gray-600 mb-4 text-lg">
            Terima kasih! Data putra-putri Anda telah terdaftar.
          </p>
          <p className="text-sm text-gray-600 mb-2">Nomor Pendaftaran Anda:</p>
          <div className="bg-gradient-to-r from-green-100 to-green-200 border-3 border-green-400 rounded-xl p-6 mb-6 shadow-lg">
            <p className="text-3xl font-bold text-green-700 tracking-wider">
              {registrationNumber}
            </p>
          </div>
          <p className="text-sm text-gray-500 mb-6">
            <strong className="text-orange-600">Info:</strong> Silakan screenshot atau catat nomor pendaftaran ini. Informasi selanjutnya akan dikirim melalui WhatsApp.
          </p>
          <Link href="/" className="block">
            <Button
              className="btn-3d btn-3d-green text-white font-bold w-full h-14 text-lg"
              size="lg"
            >
              Kembali ke Beranda
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
