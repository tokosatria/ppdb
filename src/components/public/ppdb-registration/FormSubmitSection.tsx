import { Loader2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface FormSubmitSectionProps {
  loading: boolean
  submitProgress: 1 | 2 | 3 | null
  agreeChecked: boolean
  onAgreeChange: (checked: boolean) => void
  onSubmit: (e: React.FormEvent) => void
}

export function FormSubmitSection({
  loading,
  submitProgress,
  agreeChecked,
  onAgreeChange,
  onSubmit,
}: FormSubmitSectionProps) {
  return (
    <div className="space-y-4">
      {loading && submitProgress && (
        <div className="bg-gray-100 rounded-lg p-4 space-y-2">
          <div className={`flex items-center gap-2 text-sm ${submitProgress >= 1 ? 'text-green-600' : 'text-gray-600'}`}>
            {submitProgress === 1 ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
            Mengompres gambar...
          </div>
          <div className={`flex items-center gap-2 text-sm ${submitProgress >= 2 ? 'text-green-600' : 'text-gray-600'}`}>
            {submitProgress === 2 ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
            Mengunggah dokumen...
          </div>
          <div className={`flex items-center gap-2 text-sm ${submitProgress >= 3 ? 'text-green-600' : 'text-gray-600'}`}>
            {submitProgress === 3 ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
            Menyimpan ke database...
          </div>
        </div>
      )}

      <div className="flex items-start gap-2">
        <Checkbox
          id="agreeCheck"
          checked={agreeChecked}
          onCheckedChange={(checked) => onAgreeChange(checked as boolean)}
        />
        <Label htmlFor="agreeCheck" className="text-sm leading-relaxed">
          Saya menyatakan bahwa data di atas adalah benar dan dapat dipertanggungjawabkan
        </Label>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={loading}
        onClick={onSubmit}
        className="btn-3d btn-3d-green text-white font-bold w-full h-14 text-lg"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Memproses...
          </>
        ) : (
          'Kirim Pendaftaran'
        )}
      </Button>
    </div>
  )
}
