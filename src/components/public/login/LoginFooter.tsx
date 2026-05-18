import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface LoginFooterProps {
  registerText?: string
  registerLinkText?: string
  registerHref?: string
}

export function LoginFooter({
  registerText = 'Belum punya akun admin sekolah?',
  registerLinkText = 'Daftar Admin Sekolah',
  registerHref = '/admin-registration'
}: LoginFooterProps) {
  return (
    <div className="text-center pt-6 border-t-2 border-gray-200">
      <p className="text-sm text-gray-600 mb-4">
        {registerText}
      </p>
      <Link href={registerHref} className="block">
        <Button
          type="button"
          className="btn-3d btn-3d-pink text-white font-semibold w-full h-12"
        >
          {registerLinkText}
        </Button>
      </Link>
    </div>
  )
}
