import { User } from 'lucide-react'

interface FormHeaderProps {
  currentSection: number
}

export function FormHeader({ currentSection }: FormHeaderProps) {
  return (
    <div className="text-center mb-8">
      <h2 className="text-2xl font-bold text-green-700 mb-2 flex items-center justify-center gap-2">
        <User className="h-6 w-6" />
        Formulir Pendaftaran
      </h2>
      <p className="text-gray-600">Silakan isi data dengan lengkap dan benar</p>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {[1, 2, 3, 4, 5, 6].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                currentSection >= step
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {step === 6 ? '📎' : step}
            </div>
            {step < 6 && (
              <div
                className={`w-8 h-1 ${
                  currentSection > step ? 'bg-green-600' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
