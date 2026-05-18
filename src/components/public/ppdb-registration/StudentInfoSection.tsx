import { Users } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PPDBFormData } from '@/lib/types'

interface StudentInfoSectionProps {
  formData: PPDBFormData
  onChange: (field: string, value: any) => void
}

export function StudentInfoSection({ formData, onChange }: StudentInfoSectionProps) {
  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-white rounded-xl border border-green-200">
      <h3 className="text-lg font-bold text-green-700 mb-6 flex items-center gap-2">
        <span className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm">1</span>
        <Users className="h-5 w-5" />
        Data Calon Peserta Didik
      </h3>

      <div className="space-y-4">
        <div>
          <Label className="text-sm font-medium">
            Nama Lengkap <span className="text-red-500">*</span>
          </Label>
          <Input
            value={formData.nama_lengkap}
            onChange={(e) => onChange('nama_lengkap', e.target.value)}
            placeholder="Sesuai akta kelahiran"
            required
            className="mt-1"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">NIK</Label>
            <Input
              value={formData.nik || ''}
              onChange={(e) => onChange('nik', e.target.value)}
              placeholder="Nomor Induk Kependudukan"
              maxLength={30}
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">
              Jenis Kelamin <span className="text-red-500">*</span>
            </Label>
            <Select
              value={formData.jenis_kelamin || ''}
              onValueChange={(value) => onChange('jenis_kelamin', value)}
              required
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Pilih Jenis Kelamin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LAKI_LAKI">Laki-laki</SelectItem>
                <SelectItem value="PEREMPUAN">Perempuan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Tempat Lahir</Label>
            <Input
              value={formData.tempat_lahir || ''}
              onChange={(e) => onChange('tempat_lahir', e.target.value)}
              placeholder="Kota/Kabupaten"
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Tanggal Lahir</Label>
            <Input
              type="date"
              value={formData.tanggal_lahir || ''}
              onChange={(e) => onChange('tanggal_lahir', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Agama</Label>
            <Select
              value={formData.agama}
              onValueChange={(value) => onChange('agama', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ISLAM">Islam</SelectItem>
                <SelectItem value="KRISTEN">Kristen</SelectItem>
                <SelectItem value="KATOLIK">Katolik</SelectItem>
                <SelectItem value="HINDU">Hindu</SelectItem>
                <SelectItem value="BUDDHA">Buddha</SelectItem>
                <SelectItem value="KONGHUCU">Konghucu</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium">Kewarganegaraan</Label>
            <Input
              value={formData.kewarganegaraan || ''}
              onChange={(e) => onChange('kewarganegaraan', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
