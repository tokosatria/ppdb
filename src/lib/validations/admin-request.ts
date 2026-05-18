import type { ValidationError } from './index'

export interface AdminRequestData {
  npsn: string
  nama_sekolah: string
  nama_lengkap: string
  email: string
  no_hp: string
  username_desired: string
}

/**
 * Validate NPSN format (8 digits)
 */
export function validateNPSN(npsn: string): ValidationError | null {
  if (!npsn) {
    return { field: 'npsn', message: 'NPSN harus diisi' }
  }
  if (!/^\d{8}$/.test(npsn)) {
    return { field: 'npsn', message: 'NPSN harus 8 digit angka' }
  }
  return null
}

/**
 * Validate email format
 */
export function validateEmail(email: string): ValidationError | null {
  if (!email) {
    return { field: 'email', message: 'Email harus diisi' }
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { field: 'email', message: 'Format email tidak valid' }
  }
  return null
}

/**
 * Validate username format (alphanumeric and underscore only)
 */
export function validateUsername(username: string): ValidationError | null {
  if (!username) {
    return { field: 'username_desired', message: 'Username harus diisi' }
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return { field: 'username_desired', message: 'Username hanya boleh berisi huruf, angka, dan underscore' }
  }
  return null
}

/**
 * Validate phone number format (Indonesia)
 */
export function validatePhoneNumber(phone: string): ValidationError | null {
  if (!phone) {
    return { field: 'no_hp', message: 'Nomor HP harus diisi' }
  }
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')
  // Indonesia phone numbers: 10-13 digits, starting with 0
  if (!/^0\d{9,12}$/.test(cleaned)) {
    return { field: 'no_hp', message: 'Format nomor HP tidak valid (contoh: 08123456789)' }
  }
  return null
}

/**
 * Validate complete admin request data
 */
export function validateAdminRequest(data: Partial<AdminRequestData>): ValidationError[] {
  const errors: ValidationError[] = []

  // Required fields
  const requiredFields: (keyof AdminRequestData)[] = [
    'npsn',
    'nama_sekolah',
    'nama_lengkap',
    'email',
    'no_hp',
    'username_desired'
  ]

  for (const field of requiredFields) {
    if (!data[field]) {
      errors.push({ field: field as string, message: `Field ${String(field)} harus diisi` })
    }
  }

  // Format validations
  if (data.npsn) {
    const npsnError = validateNPSN(data.npsn)
    if (npsnError) errors.push(npsnError)
  }

  if (data.email) {
    const emailError = validateEmail(data.email)
    if (emailError) errors.push(emailError)
  }

  if (data.no_hp) {
    const phoneError = validatePhoneNumber(data.no_hp)
    if (phoneError) errors.push(phoneError)
  }

  if (data.username_desired) {
    const usernameError = validateUsername(data.username_desired)
    if (usernameError) errors.push(usernameError)
  }

  return errors
}
