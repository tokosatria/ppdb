import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { School, Mail, Phone, User, Lock, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react'

interface ApproveWithPasswordModalProps {
  open: boolean
  onClose: () => void
  onApprove: (password: string) => Promise<void>
  adminRequest: {
    npsn: string
    nama_sekolah: string
    nama_lengkap: string
    email: string
    no_hp: string
    username_desired: string
  } | null
  isProcessing: boolean
}

export function ApproveWithPasswordModal({
  open,
  onClose,
  onApprove,
  adminRequest,
  isProcessing,
}: ApproveWithPasswordModalProps) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')

  const validatePassword = (pwd: string): string => {
    if (pwd.length < 8) {
      return 'Password minimal 8 karakter'
    }
    if (!/[a-z]/.test(pwd)) {
      return 'Password harus mengandung huruf kecil'
    }
    if (!/[A-Z]/.test(pwd)) {
      return 'Password harus mengandung huruf kapital'
    }
    if (!/[0-9]/.test(pwd)) {
      return 'Password harus mengandung angka'
    }
    return ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validate password
    const passwordError = validatePassword(password)
    if (passwordError) {
      setError(passwordError)
      return
    }

    // Validate password match
    if (password !== confirmPassword) {
      setError('Password dan konfirmasi password tidak sama')
      return
    }

    try {
      await onApprove(password)
      // Reset form on success
      setPassword('')
      setConfirmPassword('')
      setShowPassword(false)
      setShowConfirmPassword(false)
    } catch (err: any) {
      setError(err.message || 'Gagal menyetujui permintaan')
    }
  }

  const handleClose = () => {
    if (!isProcessing) {
      setPassword('')
      setConfirmPassword('')
      setShowPassword(false)
      setShowConfirmPassword(false)
      setError('')
      onClose()
    }
  }

  if (!adminRequest) return null

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-green-600" />
            Setujui Permintaan Admin
          </DialogTitle>
          <DialogDescription>
            Buat password untuk admin sekolah baru
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          {/* Admin Request Info */}
          <div className="space-y-4 mb-6 p-4 bg-gradient-to-r from-green-50 to-white rounded-xl border-2 border-green-200">
            <h3 className="font-bold text-green-700 flex items-center gap-2">
              <School className="h-5 w-5" />
              Data Sekolah
            </h3>
            <div className="grid gap-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">NPSN:</span>
                <span className="font-mono font-semibold text-green-700">{adminRequest.npsn}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Nama Sekolah:</span>
                <span className="font-semibold">{adminRequest.nama_sekolah}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-6 p-4 bg-gradient-to-r from-pink-50 to-white rounded-xl border-2 border-pink-200">
            <h3 className="font-bold text-pink-700 flex items-center gap-2">
              <User className="h-5 w-5" />
              Data Admin
            </h3>
            <div className="grid gap-3 text-sm">
              <div className="flex items-start justify-between">
                <span className="text-gray-600 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Nama Lengkap:
                </span>
                <span className="font-semibold text-right">{adminRequest.nama_lengkap}</span>
              </div>
              <div className="flex items-start justify-between">
                <span className="text-gray-600 flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email:
                </span>
                <span className="font-semibold text-right font-mono">{adminRequest.email}</span>
              </div>
              <div className="flex items-start justify-between">
                <span className="text-gray-600 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  No HP:
                </span>
                <span className="font-semibold text-right">{adminRequest.no_hp}</span>
              </div>
              <div className="flex items-start justify-between">
                <span className="text-gray-600 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Username:
                </span>
                <span className="font-semibold text-right font-mono text-blue-700">{adminRequest.username_desired}</span>
              </div>
            </div>
          </div>

          {/* Password Form */}
          <div className="space-y-4 mb-6 p-4 bg-gradient-to-r from-blue-50 to-white rounded-xl border-2 border-blue-200">
            <h3 className="font-bold text-blue-700 flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Set Password Admin
            </h3>

            {error && (
              <Alert variant="destructive" className="border-2 border-red-300 bg-red-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-4">
              <div>
                <Label htmlFor="password">Password *</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 8 karakter, huruf kapital, huruf kecil, dan angka"
                    className="pl-10 pr-10"
                    disabled={isProcessing}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isProcessing}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="confirmPassword">Konfirmasi Password *</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ketik ulang password"
                    className="pl-10 pr-10"
                    disabled={isProcessing}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={isProcessing}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="text-xs text-gray-600 space-y-1 bg-white p-3 rounded-lg border border-gray-200">
                <p className="font-semibold mb-2">Persyaratan Password:</p>
                <ul className="space-y-1">
                  <li className={password.length >= 8 ? 'text-green-600' : 'text-gray-500'}>
                    {password.length >= 8 ? '✓' : '○'} Minimal 8 karakter
                  </li>
                  <li className={/[a-z]/.test(password) ? 'text-green-600' : 'text-gray-500'}>
                    {/[a-z]/.test(password) ? '✓' : '○'} Mengandung huruf kecil (a-z)
                  </li>
                  <li className={/[A-Z]/.test(password) ? 'text-green-600' : 'text-gray-500'}>
                    {/[A-Z]/.test(password) ? '✓' : '○'} Mengandung huruf kapital (A-Z)
                  </li>
                  <li className={/[0-9]/.test(password) ? 'text-green-600' : 'text-gray-500'}>
                    {/[0-9]/.test(password) ? '✓' : '○'} Mengandung angka (0-9)
                  </li>
                  <li className={password === confirmPassword && password ? 'text-green-600' : 'text-gray-500'}>
                    {password === confirmPassword && password ? '✓' : '○'} Password cocok
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <Alert className="bg-yellow-50 border-2 border-yellow-200 mb-6">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 text-sm">
              <strong>Perhatian:</strong> Password ini akan digunakan oleh admin untuk login pertama kali.
              Admin dapat mengubah password setelah berhasil login.
            </AlertDescription>
          </Alert>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isProcessing}
            >
              Batal
            </Button>
            <Button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white font-bold"
              disabled={isProcessing || !password || !confirmPassword}
            >
              {isProcessing ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Memproses...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Setujui & Buat Akun
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
