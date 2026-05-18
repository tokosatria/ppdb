import { MapPin } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PPDBFormData } from '@/lib/types'

interface AddressInfoSectionProps {
  formData: PPDBFormData
  onChange: (field: string, value: any) => void
}

export function AddressInfoSection({ formData, onChange }: AddressInfoSectionProps) {
  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-yellow-50 to-white rounded-xl border border-yellow-200">
      <h3 className="text-lg font-bold text-yellow-700 mb-6 flex items-center gap-2">
        <span className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm">2</span>
        <MapPin className="h-5 w-5" />
        Alamat Tempat Tinggal
      </h3>

      <div className="space-y-4">
        <div>
          <Label className="text-sm font-medium">
            Alamat Lengkap <span className="text-red-500">*</span>
          </Label>
          <Textarea
            value={formData.alamat}
            onChange={(e) => onChange('alamat', e.target.value)}
            placeholder="Nama Jalan, Gang, No Rumah"
            required
            className="mt-1 min-h-24"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-sm font-medium">RT</Label>
            <Input
              value={formData.rt || ''}
              onChange={(e) => onChange('rt', e.target.value)}
              placeholder="001"
              maxLength={10}
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">RW</Label>
            <Input
              value={formData.rw || ''}
              onChange={(e) => onChange('rw', e.target.value)}
              placeholder="002"
              maxLength={10}
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Kode Pos</Label>
            <Input
              value={formData.kode_pos || ''}
              onChange={(e) => onChange('kode_pos', e.target.value)}
              placeholder="70311"
              maxLength={10}
              className="mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Kelurahan/Desa</Label>
            <Input
              value={formData.kelurahan || ''}
              onChange={(e) => onChange('kelurahan', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Kecamatan</Label>
            <Input
              value={formData.kecamatan || ''}
              onChange={(e) => onChange('kecamatan', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Kabupaten/Kota</Label>
            <Input
              value={formData.kabupaten_kota || ''}
              onChange={(e) => onChange('kabupaten_kota', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Provinsi</Label>
            <Input
              value={formData.provinsi || ''}
              onChange={(e) => onChange('provinsi', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Tinggal Bersama</Label>
            <Select
              value={formData.tinggal_bersama}
              onValueChange={(value) => onChange('tinggal_bersama', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ORANG_TUA">Orang Tua</SelectItem>
                <SelectItem value="WALI">Wali</SelectItem>
                <SelectItem value="LAINNYA">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium">Status Tempat Tinggal</Label>
            <Select
              value={formData.jenis_tinggal}
              onValueChange={(value) => onChange('jenis_tinggal', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MILIK_SENDIRI">Milik Sendiri</SelectItem>
                <SelectItem value="SEWA_KONTRAK">Sewa / Kontrak</SelectItem>
                <SelectItem value="MENUMPANG">Menumpang</SelectItem>
                <SelectItem value="KOS">Kos</SelectItem>
                <SelectItem value="ASRAMA">Asrama</SelectItem>
                <SelectItem value="LAINNYA">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Moda Transportasi</Label>
            <Select
              value={formData.moda_transportasi}
              onValueChange={(value) => onChange('moda_transportasi', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="JALAN_KAKI">Jalan Kaki</SelectItem>
                <SelectItem value="KENDARAAN_PRIBADI">Kendaraan Pribadi</SelectItem>
                <SelectItem value="ANGKUTAN_UMUM">Angkutan Umum</SelectItem>
                <SelectItem value="JEMPUT_SEKOLAH">Jemput Sekolah</SelectItem>
                <SelectItem value="ANTAR_JEMPUT_KELUARGA">Antar Jemput Keluarga</SelectItem>
                <SelectItem value="LAINNYA">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium">Jarak Tempuh (Meter)</Label>
            <Input
              type="number"
              value={formData.jarak_tempuh_m || ''}
              onChange={(e) => onChange('jarak_tempuh_m', e.target.value ? parseFloat(e.target.value) : undefined)}
              placeholder="Contoh: 500"
              step="0.01"
              min="0"
              className="mt-1"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
