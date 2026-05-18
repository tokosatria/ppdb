'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { School, PPDBFormData } from '@/lib/types'
import { SchoolInfoBar } from './SchoolInfoBar'
import { FormHeader } from './FormHeader'
import { StudentInfoSection } from './StudentInfoSection'
import { AddressInfoSection } from './AddressInfoSection'
import { MotherInfoSection } from './MotherInfoSection'
import { FatherInfoSection } from './FatherInfoSection'
import { GuardianInfoSection } from './GuardianInfoSection'
import { PhysicalInfoSection } from './PhysicalInfoSection'
import { DocumentUploadSection } from './DocumentUploadSection'
import { FormSubmitSection } from './FormSubmitSection'
import { SuccessCard } from './SuccessCard'

interface PPDBRegistrationFormProps {
  school: School
}

export function PPDBRegistrationForm({ school }: PPDBRegistrationFormProps) {
  const [currentSection, setCurrentSection] = useState(1)
  const [loading, setLoading] = useState(false)
  const [submitProgress, setSubmitProgress] = useState<1 | 2 | 3 | null>(null)
  const [success, setSuccess] = useState(false)
  const [registrationNumber, setRegistrationNumber] = useState('')
  const [error, setError] = useState('')

  const [formData, setFormData] = useState<PPDBFormData>({
  npsn: school.npsn,
  nama_lengkap: '',
  nik: undefined,
  jenis_kelamin: undefined,
  tempat_lahir: undefined,
  tanggal_lahir: undefined,

  agama: 'ISLAM',
  kewarganegaraan: 'WNI',

  alamat: '',
  rt: undefined,
  rw: undefined,
  kode_pos: undefined,
  kelurahan: undefined,
  kecamatan: undefined,
  kabupaten_kota: undefined,

  provinsi: 'Jawa Barat',

  tinggal_bersama: 'ORANG_TUA',
  jenis_tinggal: 'MILIK_SENDIRI',
  moda_transportasi: 'JALAN_KAKI',

  jarak_tempuh_m: undefined,

  nama_ibu_kandung: '',
  tahun_lahir_ibu: undefined,
  nik_ibu: undefined,
  pendidikan_ibu: undefined,
  pekerjaan_ibu: undefined,
  penghasilan_ibu_per_bulan: undefined,
  no_hp_ibu: '',

  nama_ayah: undefined,
  tahun_lahir_ayah: undefined,
  nik_ayah: undefined,
  pendidikan_ayah: undefined,
  pekerjaan_ayah: undefined,
  penghasilan_ayah_per_bulan: undefined,
  no_hp_ayah: undefined,

  ada_wali: false,
  nama_wali: undefined,
  hubungan_wali: undefined,
  pekerjaan_wali: undefined,
  penghasilan_wali_per_bulan: undefined,
  no_hp_wali: undefined,
  tahun_lahir_wali: undefined,

  berat_badan_kg: undefined,
  tinggi_badan_cm: undefined,

  file_kk: undefined,
  file_akta: undefined,
})

  const [files, setFiles] = useState({
    kk: null as File | null,
    akta: null as File | null,
  })

  const [previews, setPreviews] = useState({
    kk: '',
    akta: '',
  })

  const [agreeChecked, setAgreeChecked] = useState(false)

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileSelect = async (type: 'kk' | 'akta', file: File) => {
    if (!file) return

    // Validate file type
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Format file harus JPG, PNG, atau WebP')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran file maksimal 5MB')
      return
    }

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviews(prev => ({ ...prev, [type]: e.target?.result as string }))
    }
    reader.readAsDataURL(file)

    setFiles(prev => ({ ...prev, [type]: file }))
    setError('')
  }

  const removeFile = (type: 'kk' | 'akta') => {
    setFiles(prev => ({ ...prev, [type]: null }))
    setPreviews(prev => ({ ...prev, [type]: '' }))
  }

  const compressImage = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')

      img.onload = () => {
        const maxWidth = 1200
        const maxHeight = 1200
        let width = img.width
        let height = img.height

        if (width > maxWidth) {
          height = (height * maxWidth) / width
          width = maxWidth
        }
        if (height > maxHeight) {
          width = (width * maxHeight) / height
          height = maxHeight
        }

        canvas.width = width
        canvas.height = height

        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height)

          canvas.toBlob(
            (blob) => {
              if (blob) {
                const reader = new FileReader()
                reader.onload = () => resolve(reader.result as string)
                reader.onerror = reject
                reader.readAsDataURL(blob)
              } else {
                reject(new Error('Failed to compress image'))
              }
            },
            'image/jpeg',
            0.7
          )
        }
      }

      img.onerror = reject
      img.src = URL.createObjectURL(file)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.nama_lengkap || !formData.jenis_kelamin || !formData.alamat) {
      setError('Mohon lengkapi data yang wajib diisi')
      return
    }

    if (!formData.nama_ibu_kandung || !formData.no_hp_ibu) {
      setError('Mohon lengkapi data ibu kandung')
      return
    }

    if (!agreeChecked) {
      setError('Mohon centang pernyataan kebenaran data')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Step 1: Compress images
      setSubmitProgress(1)
      const compressedKK = files.kk ? await compressImage(files.kk) : ''
      const compressedAkta = files.akta ? await compressImage(files.akta) : ''

      // Step 2: Upload to server
      setSubmitProgress(2)
      const uploadResponse = await fetch('/api/upload/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kk: compressedKK,
          akta: compressedAkta,
          npsn: formData.npsn,
          namaSiswa: formData.nama_lengkap,
        }),
      })

      if (!uploadResponse.ok) {
        throw new Error('Gagal mengunggah dokumen')
      }

      const uploadData = await uploadResponse.json()

      // Step 3: Save to database
      setSubmitProgress(3)
      const response = await fetch('/api/ppdb/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          url_kk: uploadData.url_kk || null,
          url_akta: uploadData.url_akta || null,
        }),
      })

      if (!response.ok) {
        throw new Error('Gagal menyimpan data')
      }

      const data = await response.json()
      setRegistrationNumber(data.nomor_pendaftaran)
      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
      setSubmitProgress(null)
    }
  }

  if (success) {
    return <SuccessCard registrationNumber={registrationNumber} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* School Info Bar */}
      <SchoolInfoBar school={school} />

      {/* Form Container */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="card-3d p-1">
          <CardContent className="pt-8">
            {/* Header */}
            <FormHeader currentSection={currentSection} />

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              {/* Section 1: Data Siswa */}
              <StudentInfoSection formData={formData} onChange={handleInputChange} />

              {/* Section 2: Alamat */}
              <AddressInfoSection formData={formData} onChange={handleInputChange} />

              {/* Section 3: Data Ibu */}
              <MotherInfoSection formData={formData} onChange={handleInputChange} />

              {/* Section 4: Data Ayah */}
              <FatherInfoSection formData={formData} onChange={handleInputChange} />

              {/* Section 5: Data Wali */}
              <GuardianInfoSection formData={formData} onChange={handleInputChange} />

              {/* Section 6: Data Fisik */}
              <PhysicalInfoSection formData={formData} onChange={handleInputChange} />

              {/* Section 6: Upload Dokumen */}
              <DocumentUploadSection
                previews={previews}
                onFileSelect={handleFileSelect}
                onRemoveFile={removeFile}
              />

              {/* Submit Section */}
              <FormSubmitSection
                loading={loading}
                submitProgress={submitProgress}
                agreeChecked={agreeChecked}
                onAgreeChange={setAgreeChecked}
                onSubmit={handleSubmit}
              />
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
