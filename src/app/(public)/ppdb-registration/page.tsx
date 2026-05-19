import { Suspense } from 'react'
import PPDBRegistrationContent from './PPDBRegistrationContent'

export default function PPDBRegistrationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-green-50">
          <div className="text-center">
            <p className="text-gray-600">Memuat halaman pendaftaran...</p>
          </div>
        </div>
      }
    >
      <PPDBRegistrationContent />
    </Suspense>
  )
}
