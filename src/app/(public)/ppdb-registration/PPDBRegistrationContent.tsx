'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { PPDBRegistrationForm } from '@/components/public/PPDBRegistrationForm'
import { School } from '@/types'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, Loader2, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PPDBRegistrationContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const npsn = searchParams.get('npsn')

  const [school, setSchool] = useState<School | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!npsn) {
      setError('NPSN sekolah tidak ditemukan')
      setLoading(false)
      return
    }

    fetchSchool(npsn)
  }, [npsn])

  const fetchSchool = async (npsn: string) => {
    try {
      const response = await fetch(
        `/api/schools/by-npsn?npsn=${encodeURIComponent(npsn)}`
      )

      if (!response.ok) {
        throw new Error('Sekolah tidak ditemukan')
      }

      const data = await response.json()
      setSchool(data.school)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Memuat data sekolah...</p>
        </div>
      </div>
    )
  }

  if (error || !school) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
        <div className="max-w-md w-full">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {error || 'Sekolah tidak ditemukan'}
            </AlertDescription>
          </Alert>

          <Button
            onClick={() => router.push('/')}
            className="mt-4 w-full"
            variant="outline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    )
  }

  return <PPDBRegistrationForm school={school} />
}