import type { ValidationError } from './index'

export interface PPDBRegistrationData {
  npsn: string
  nama_lengkap: string
  alamat: string
  nama_ibu_kandung: string
  no_hp_ibu: string
  [key: string]: any
}

/**
 * Required fields for PPDB registration
 */
const REQUIRED_FIELDS: (keyof PPDBRegistrationData)[] = [
  'npsn',
  'nama_lengkap',
  'alamat',
  'nama_ibu_kandung',
  'no_hp_ibu'
]

/**
 * Validate PPDB registration data
 */
export function validatePPDBRegistration(data: Partial<PPDBRegistrationData>): ValidationError[] {
  const errors: ValidationError[] = []

  // Check required fields
  for (const field of REQUIRED_FIELDS) {
    if (!data[field]) {
      errors.push({ field: field as string, message: `Field ${String(field)} harus diisi` })
    }
  }

  // Validate NPSN format if provided
  if (data.npsn && !/^\d{8}$/.test(data.npsn)) {
    errors.push({ field: 'npsn', message: 'NPSN harus 8 digit angka' })
  }

  // Validate phone number format if provided
  if (data.no_hp_ibu) {
    const cleaned = data.no_hp_ibu.replace(/\D/g, '')
    if (!/^0\d{9,12}$/.test(cleaned)) {
      errors.push({ field: 'no_hp_ibu', message: 'Format nomor HP tidak valid' })
    }
  }

  return errors
}
