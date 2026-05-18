/**
 * PPDB Service
 * Business logic for PPDB registration operations
 */

import { supabaseAdmin } from '@/lib/supabase/admin'

export interface PPDBRegistrationResult {
  success: boolean
  data?: any
  nomor_pendaftaran?: string
  error?: string
}

function generateNomorPendaftaran(npsn: string): string {
  const now = new Date()
  const year = now.getFullYear()
  const random = Math.floor(1000 + Math.random() * 9000)
  return `PPDB-${npsn}-${year}-${random}`
}

/**
 * Validate school exists and is active
 */
async function validateSchool(npsn: string): Promise<{ valid: boolean; error?: string }> {
  const { data: school, error } = await supabaseAdmin
    .from('schools')
    .select('npsn, is_active')
    .eq('npsn', npsn)
    .eq('is_active', true)
    .single()

  if (error || !school) {
    return {
      valid: false,
      error: 'Sekolah tidak ditemukan atau tidak aktif'
    }
  }

  return { valid: true }
}

/**
 * Register new student for PPDB
 */
export async function registerPPDB(data: any): Promise<PPDBRegistrationResult> {
  try {
    // Validate school
    const schoolValidation = await validateSchool(data.npsn)
    if (!schoolValidation.valid) {
      return {
        success: false,
        error: schoolValidation.error
      }
    }

    // BERSIHKAN DATA: Buang kolom 'status' jika kekirim dari frontend
    const { status, ...cleanRegistrationData } = data;

    // Create registration 
    const { data: registrationData, error: registrationError } = await supabaseAdmin
      .from('registrations')
      .insert({
        ...cleanRegistrationData,
        nomor_pendaftaran: generateNomorPendaftaran(data.npsn),
      })
      .select()
      .single()

    if (registrationError) {
      console.error('Registration error:', registrationError)
      return {
        success: false,
        error: 'Gagal menyimpan data pendaftaran'
      }
    }

    return {
      success: true,
      data: registrationData,
      nomor_pendaftaran: registrationData.nomor_pendaftaran,
    }
  } catch (error) {
    console.error('PPDB registration error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat mendaftar'
    }
  }
}

/**
 * Get registrations by school NPSN
 */
export async function getRegistrationsBySchool(npsn: string, filters?: any) {
  try {
    let query = supabaseAdmin
      .from('registrations')
      .select('*')
      .eq('npsn', npsn)
      .order('created_at', { ascending: false })

    if (filters?.search) {
      query = query.ilike('nama_lengkap', `%${filters.search}%`)
    }

    const { data, error } = await query

    if (error) {
      console.error('Get registrations error:', error)
      return { success: false, error: 'Gagal mengambil data pendaftaran' }
    }

    return { success: true, data: data || [] }
  } catch (error) {
    console.error('Get registrations error:', error)
    return { success: false, error: 'Terjadi kesalahan saat mengambil data' }
  }
}