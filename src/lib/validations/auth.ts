import type { ValidationError } from './index'

export interface LoginCredentials {
  email: string
  password: string
}

/**
 * Validate login credentials
 */
export function validateLoginCredentials(credentials: Partial<LoginCredentials>): ValidationError[] {
  const errors: ValidationError[] = []

  if (!credentials.email) {
    errors.push({ field: 'email', message: 'Email harus diisi' })
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(credentials.email)) {
      errors.push({ field: 'email', message: 'Format email tidak valid' })
    }
  }

  if (!credentials.password) {
    errors.push({ field: 'password', message: 'Password harus diisi' })
  }

  return errors
}
