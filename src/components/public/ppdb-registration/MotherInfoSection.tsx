import { Heart } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PPDBFormData } from '@/lib/types'

interface MotherInfoSectionProps {
  formData: PPDBFormData
  onChange: (field: string, value: any) => void
}

export function MotherInfoSection({ formData, onChange }: MotherInfoSectionProps) {
  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-pink-50 to-white rounded-xl border border-pink-200">
      <h3 className="text-lg font-bold text-pink-700 mb-6 flex items-center gap-2">
        <span className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center text-sm">3</span>
        <Heart className="h-5 w-5" />
        Data Ibu Kandung
      </h3>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">
              Nama Ibu Kandung <span className="text-red-500">*</span>
            </Label>
            <Input
              value={formData.nama_ibu_kandung}
              onChange={(e) => onChange('nama_ibu_kandung', e.target.value)}
              required
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Tahun Lahir</Label>
            <Input
              type="number"
              value={formData.tahun_lahir_ibu || ''}
              onChange={(e) => onChange('tahun_lahir_ibu', e.target.value ? parseInt(e.target.value) : undefined)}
              placeholder="Contoh: 1990"
              min="1950"
              max="2020"
              className="mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">NIK Ibu</Label>
            <Input
              value={formData.nik_ibu || ''}
              onChange={(e) => onChange('nik_ibu', e.target.value)}
              maxLength={30}
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Pendidikan Terakhir</Label>
            <Select
              value={formData.pendidikan_ibu || ''}
              onValueChange={(value) => onChange('pendidikan_ibu', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="-- Pilih --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TIDAK_SEKOLAH">Tidak Sekolah</SelectItem>
                <SelectItem value="SD_SMP_SMA">SD / Sederajat</SelectItem>
                <SelectItem value="SMP_SMP_SMA">SMP / Sederajat</SelectItem>
                <SelectItem value="SMA_SMK">SMA / SMK / Sederajat</SelectItem>
                <SelectItem value="D1_D2_D3">D1 / D2 / D3</SelectItem>
                <SelectItem value="S1">S1</SelectItem>
                <SelectItem value="S2">S2</SelectItem>
                <SelectItem value="S3">S3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Pekerjaan</Label>
            <Select
              value={formData.pekerjaan_ibu || ''}
              onValueChange={(value) => {
                onChange('pekerjaan_ibu', value)
                if (value === 'TIDAK_BEKERJA' || value === 'MENINGGAL') {
                  onChange('penghasilan_ibu_per_bulan', 0)
                }
              }}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="-- Pilih --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TIDAK_BEKERJA">Tidak Bekerja</SelectItem>
                <SelectItem value="MENINGGAL">Meninggal</SelectItem>
                <SelectItem value="PNS_TNI_POLRI">PNS / TNI / Polri</SelectItem>
                <SelectItem value="KARYAWAN_SWASTA">Karyawan Swasta</SelectItem>
                <SelectItem value="WIRAUSAHA_PEDAGANG">Wirausaha / Pedagang</SelectItem>
                <SelectItem value="PETANI_PETERNAK">Petani / Peternak</SelectItem>
                <SelectItem value="BURUH">Buruh</SelectItem>
                <SelectItem value="GURU_DOSEN">Guru / Dosen</SelectItem>
                <SelectItem value="TENAGA_MEDIS_KESEHATAN">Tenaga Medis / Kesehatan</SelectItem>
                <SelectItem value="PENGACARA_HAKIM_JAKSA">Pengacara / Hakim / Jaksa</SelectItem>
                <SelectItem value="PEKERJA_SENI_BUDAYA">Pekerja Seni / Budaya / Pariwisata</SelectItem>
                <SelectItem value="IMAM_PASTOR_PENDETA_ULAMA">Imam / Pastor / Pendeta / Ulama</SelectItem>
                <SelectItem value="PELAJAR_MAHASISWA">Pelajar / Mahasiswa</SelectItem>
                <SelectItem value="IBU_RUMAH_TANGGA">Ibu Rumah Tangga</SelectItem>
                <SelectItem value="LAINNYA">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium">
              No. HP Ibu <span className="text-red-500">*</span>
            </Label>
            <Input
              type="tel"
              value={formData.no_hp_ibu}
              onChange={(e) => onChange('no_hp_ibu', e.target.value)}
              placeholder="08xxxxxxxxxx"
              required
              className="mt-1"
            />
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium">Penghasilan per Bulan (Rp)</Label>
          <Input
            type="text"
            inputMode="numeric"
            value={formData.penghasilan_ibu_per_bulan ? Number(formData.penghasilan_ibu_per_bulan).toLocaleString('id-ID') : ''}
            onChange={(e) => {
              // Hapus semua karakter selain angka (termasuk titik yang muncul otomatis)
              const angkaBersih = e.target.value.replace(/\D/g, '')
              // Kirim ke state sebagai Integer murni
              onChange('penghasilan_ibu_per_bulan', angkaBersih === '' ? undefined : parseInt(angkaBersih))
            }}
            placeholder=""
            className="mt-1"
          />
          <p className="text-xs text-gray-500 mt-1">
            Ketik angka saja, titik pemisah ribuan akan muncul otomatis
          </p>
        </div>
      </div>
    </div>
  )
}
