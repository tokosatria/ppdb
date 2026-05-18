import { Shield } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { PPDBFormData } from '@/lib/types'

interface GuardianInfoSectionProps {
  formData: PPDBFormData
  onChange: (field: string, value: any) => void
}

export function GuardianInfoSection({ formData, onChange }: GuardianInfoSectionProps) {
  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 to-white rounded-xl border border-purple-200">
      <h3 className="text-lg font-bold text-purple-700 mb-6 flex items-center gap-2">
        <span className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm">5</span>
        <Shield className="h-5 w-5" />
        Data Wali <span className="text-sm font-normal text-gray-500">(Opsional)</span>
      </h3>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Checkbox
            id="ada_wali"
            checked={formData.ada_wali}
            onCheckedChange={(checked) => onChange('ada_wali', checked)}
          />
          <Label htmlFor="ada_wali" className="text-sm">
            Centang jika anak didampingi/diasuh oleh Wali
          </Label>
        </div>

        {formData.ada_wali && (
          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Nama Wali</Label>
                <Input
                  value={formData.nama_wali || ''}
                  onChange={(e) => onChange('nama_wali', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Hubungan dengan Anak</Label>
                <Input
                  value={formData.hubungan_wali || ''}
                  onChange={(e) => onChange('hubungan_wali', e.target.value)}
                  placeholder="Contoh: Paman, Bibi, Nenek"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Pekerjaan Wali</Label>
                <Input
                  value={formData.pekerjaan_wali || ''}
                  onChange={(e) => onChange('pekerjaan_wali', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">No. HP Wali</Label>
                <Input
                  type="tel"
                  value={formData.no_hp_wali || ''}
                  onChange={(e) => onChange('no_hp_wali', e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium">Tahun Lahir Wali</Label>
              <Input
                type="number"
                value={formData.tahun_lahir_wali || ''}
                onChange={(e) => onChange('tahun_lahir_wali', e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="Contoh: 1975"
                min="1940"
                max="2020"
                className="mt-1"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
