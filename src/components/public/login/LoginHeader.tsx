import { LogIn } from 'lucide-react'
import { CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

interface LoginHeaderProps {
  title?: string
  description?: string
}

export function LoginHeader({
  title = 'Login Admin',
  description = 'Masuk ke dashboard PPDB sekolah Anda'
}: LoginHeaderProps) {
  return (
    <CardHeader className="space-y-2 pb-6">
      <div className="flex justify-center mb-4">
        <div className="logo-3d w-16 h-16 rounded-2xl flex items-center justify-center">
          <LogIn className="h-8 w-8 text-white" />
        </div>
      </div>
      <CardTitle className="text-2xl font-bold text-center text-green-700">
        {title}
      </CardTitle>
      <CardDescription className="text-center text-gray-600">
        {description}
      </CardDescription>
    </CardHeader>
  )
}
