import { Button } from '@/components/ui/button'
import { Loader2, LogIn } from 'lucide-react'

interface LoginSubmitButtonProps {
  loading: boolean
  disabled?: boolean
  text?: string
  loadingText?: string
}

export function LoginSubmitButton({
  loading,
  disabled = false,
  text = 'Login',
  loadingText = 'Memproses...'
}: LoginSubmitButtonProps) {
  return (
    <Button
      type="submit"
      className="btn-3d btn-3d-green text-white font-bold w-full h-12 text-base"
      disabled={disabled || loading}
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          {loadingText}
        </>
      ) : (
        <>
          <LogIn className="mr-2 h-5 w-5" />
          {text}
        </>
      )}
    </Button>
  )
}
