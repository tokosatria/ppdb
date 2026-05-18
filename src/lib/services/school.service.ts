import { supabase } from '@/lib/supabase/client'
export interface SchoolResult {
  success: boolean
  data?: any
  error?: string
}

/**
 * Search schools by name or NPSN (public access)
 */
export async function searchSchools(keyword: string): Promise<SchoolResult> {
  try {
    if (!keyword || keyword.trim().length < 3) {
      return {
        success: false,
        error: 'Keyword harus minimal 3 karakter'
      }
    }

    const { data, error } = await supabase
      .from('schools')
      .select('*')
      .or(`nama_sekolah.ilike.%${keyword}%,npsn.ilike.%${keyword}%`)
      .eq('is_active', true)
      .order('nama_sekolah', { ascending: true })
      .limit(20)

    if (error) {
      console.error('Search schools error:', error)
      return {
        success: false,
        error: 'Gagal mencari sekolah'
      }
    }

    return {
      success: true,
      data: data || []
    }
  } catch (error) {
    console.error('Search schools error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat mencari sekolah'
    }
  }
}

/**
 * Get school by NPSN (public access)
 */
export async function getSchoolByNPSN(npsn: string): Promise<SchoolResult> {
  try {
    const { data, error } = await supabase
      .from('schools')
      .select('*')
      .eq('npsn', npsn)
      .eq('is_active', true)
      .single()

    if (error) {
      console.error('Get school error:', error)
      return {
        success: false,
        error: 'Sekolah tidak ditemukan'
      }
    }

    return {
      success: true,
      data
    }
  } catch (error) {
    console.error('Get school error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat mengambil data sekolah'
    }
  }
}

/**
 * Get all active schools (public access)
 */
export async function getAllSchools(): Promise<SchoolResult> {
  try {
    const { data, error } = await supabase
      .from('schools')
      .select('*')
      .eq('is_active', true)
      .order('nama_sekolah', { ascending: true })

    if (error) {
      console.error('Get all schools error:', error)
      return {
        success: false,
        error: 'Gagal mengambil data sekolah'
      }
    }

    return {
      success: true,
      data: data || []
    }
  } catch (error) {
    console.error('Get all schools error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat mengambil data sekolah'
    }
  }
}
