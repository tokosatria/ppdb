import { Input } from '@/components/ui/input'
import { User, Lock } from 'lucide-react'

interface LoginFormFieldsProps {
  email: string
  password: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  disabled?: boolean
}

export function LoginFormFields({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  disabled = false
}: LoginFormFieldsProps) {
  return (
    <>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <User className="h-4 w-4 text-green-600" />
          Email
        </label>
        <Input
          type="email"
          placeholder="admin@sekolah.com"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          required
          disabled={disabled}
          className="input-3d h-12 text-base"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Lock className="h-4 w-4 text-green-600" />
          Password
        </label>
        <Input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          required
          disabled={disabled}
          className="input-3d h-12 text-base"
        />
      </div>
    </>
  )
}
