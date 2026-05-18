import { Weight } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { PPDBFormData } from '@/lib/types'

interface PhysicalInfoSectionProps {
  formData: PPDBFormData
  onChange: (field: string, value: any) => void
}

export function PhysicalInfoSection({ formData, onChange }: PhysicalInfoSectionProps) {
  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-orange-50 to-white rounded-xl border border-orange-200">
      <h3 className="text-lg font-bold text-orange-700 mb-6 flex items-center gap-2">
        <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">6</span>
        <Weight className="h-5 w-5" />
        Data Fisik
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium">Berat Badan (kg)</Label>
          <Input
            type="number"
            value={formData.berat_badan_kg || ''}
            onChange={(e) => onChange('berat_badan_kg', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="Contoh: 15.50"
            step="0.01"
            min="0"
            className="mt-1"
          />
        </div>
        <div>
          <Label className="text-sm font-medium">Tinggi Badan (cm)</Label>
          <Input
            type="number"
            value={formData.tinggi_badan_cm || ''}
            onChange={(e) => onChange('tinggi_badan_cm', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="Contoh: 105.00"
            step="0.01"
            min="0"
            className="mt-1"
          />
        </div>
      </div>
    </div>
  )
}
