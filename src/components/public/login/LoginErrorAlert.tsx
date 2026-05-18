import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'

interface LoginErrorAlertProps {
  error: string
}

export function LoginErrorAlert({ error }: LoginErrorAlertProps) {
  if (!error) return null

  return (
    <Alert variant="destructive" className="border-2 border-red-300 bg-red-50">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className="font-medium">{error}</AlertDescription>
    </Alert>
  )
}
