import { AdminRequestData, ValidationError } from '@/lib/validations'
// UBAH: Pakai Admin (Service Role) seperti di ppdb.service.ts
import { supabaseAdmin } from '@/lib/supabase/admin'

export interface AdminRequestResult {
  success: boolean
  data?: any
  error?: string
}

/**
 * Check if email already exists in admin_requests
 */
export async function checkDuplicateEmail(email: string): Promise<boolean> {
  const { data } = await supabaseAdmin
    .from('admin_requests')
    .select('id')
    .eq('email', email)
    .single()

  return !!data
}

/**
 * Check if NPSN already exists (excluding rejected requests)
 */
export async function checkDuplicateNPSN(npsn: string): Promise<boolean> {
  const { data } = await supabaseAdmin
    .from('admin_requests')
    .select('id')
    .eq('npsn', npsn)
    .neq('status', 'REJECTED')
    .single()

  return !!data
}

/**
 * Create a new admin request
 */
export async function createAdminRequest(data: AdminRequestData): Promise<AdminRequestResult> {
  try {
    // Check for duplicate email
    const emailExists = await checkDuplicateEmail(data.email)
    if (emailExists) {
      return {
        success: false,
        error: 'Email sudah terdaftar'
      }
    }

    // Check for duplicate NPSN
    const npsnExists = await checkDuplicateNPSN(data.npsn)
    if (npsnExists) {
      return {
        success: false,
        error: 'Sekolah dengan NPSN ini sudah terdaftar atau dalam proses review'
      }
    }

    // Create admin request menggunakan supabaseAdmin (KEBAL RLS)
    const { data: requestData, error: requestError } = await supabaseAdmin
      .from('admin_requests')
      .insert({
        npsn: data.npsn,
        nama_sekolah: data.nama_sekolah,
        nama_lengkap: data.nama_lengkap,
        email: data.email,
        no_hp: data.no_hp,
        username_desired: data.username_desired,
        status: 'PENDING',
      })
      .select()
      .single()

    if (requestError) {
      console.error('Admin request error:', requestError)
      return {
        success: false,
        error: 'Gagal membuat permintaan admin'
      }
    }

    return {
      success: true,
      data: requestData
    }
  } catch (error) {
    console.error('Create admin request error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat mengirim permintaan'
    }
  }
}

/**
 * Get pending admin requests
 */
export async function getPendingAdminRequests(): Promise<AdminRequestResult> {
  try {
    const { data, error } = await supabaseAdmin
      .from('admin_requests')
      .select('*')
      .eq('status', 'PENDING')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Get pending requests error:', error)
      return {
        success: false,
        error: 'Gagal mengambil data permintaan'
      }
    }

    return {
      success: true,
      data: data || []
    }
  } catch (error) {
    console.error('Get pending requests error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat mengambil data'
    }
  }
}

/**
 * Approve admin request and create user account and school
 */
export async function approveAdminRequest(requestId: string, reviewerId: string, password: string): Promise<AdminRequestResult> {
  try {
    // Get the request
    const { data: request, error: requestError } = await supabaseAdmin
      .from('admin_requests')
      .select('*')
      .eq('id', requestId)
      .single()

    if (requestError || !request) {
      return {
        success: false,
        error: 'Permintaan tidak ditemukan'
      }
    }

    if (request.status !== 'PENDING') {
      return {
        success: false,
        error: 'Permintaan ini sudah diproses'
      }
    }

    // Validate password
    const passwordError = validatePassword(password)
    if (passwordError) {
      return {
        success: false,
        error: passwordError
      }
    }

    // Create auth user using Supabase Admin API (via service role)
    const adminAuthResponse = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        'apikey': process.env.SUPABASE_SERVICE_ROLE_KEY || '',
      },
      body: JSON.stringify({
        email: request.email,
        password: password,
        email_confirm: true,
        user_metadata: {
          full_name: request.nama_lengkap,
        },
      }),
    })

    if (!adminAuthResponse.ok) {
      const errorData = await adminAuthResponse.json()
      console.error('Create auth user error:', errorData)
      return {
        success: false,
        error: 'Gagal membuat akun pengguna'
      }
    }

    const authUserData = await adminAuthResponse.json()

    // Create school
    const { data: schoolData, error: schoolError } = await supabaseAdmin
      .from('schools')
      .insert({
        id: authUserData.id,
        npsn: request.npsn,
        nama_sekolah: request.nama_sekolah,
        is_active: true,
      })
      .select()
      .single()

    if (schoolError) {
      console.error('Create school error:', schoolError)
      // CLEANUP: Hapus akun auth yang sudah terlanjur dibuat
      await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/admin/users/${authUserData.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          'apikey': process.env.SUPABASE_SERVICE_ROLE_KEY || '',
        }
      });
      return {
        success: false,
        error: 'Gagal membuat data sekolah'
      }
    }

    // Create user profile (USERNAME DIHAPUS KARENA TIDAK ADA DI DATABASE)
    const { error: userError } = await supabaseAdmin
      .from('users')
      .insert({
        id: authUserData.id,
        email: request.email,
        role: 'SCHOOL_ADMIN',
        npsn: request.npsn,
      })

    if (userError) {
      console.error('Create user error:', userError)
      
      // CLEANUP ANTI DATA YATIM: Hapus akun auth
      await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/admin/users/${authUserData.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          'apikey': process.env.SUPABASE_SERVICE_ROLE_KEY || '',
        }
      });
      
      // CLEANUP ANTI DATA YATIM: Hapus sekolah
      await supabaseAdmin.from('schools').delete().eq('id', authUserData.id);

      return {
        success: false,
        error: 'Gagal membuat profil pengguna. Data yang terlanjur dibuat telah dibersihkan otomatis.'
      }
    }

    // Update admin request status
    const { error: updateError } = await supabaseAdmin
      .from('admin_requests')
      .update({
        status: 'APPROVED',
        reviewed_at: new Date().toISOString(),
        reviewed_by: reviewerId,
        created_auth_uid: authUserData.id,
      })
      .eq('id', requestId)

    if (updateError) {
      console.error('Update request status error:', updateError)
      return {
        success: false,
        error: 'Gagal mengupdate status permintaan'
      }
    }

    return {
      success: true,
      data: {
        user: authUserData,
        school: schoolData,
      }
    }
  } catch (error) {
    console.error('Approve admin request error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat menyetujui permintaan'
    }
  }
}

/**
 * Reject admin request
 */
export async function rejectAdminRequest(requestId: string, reviewerId: string, reason?: string): Promise<AdminRequestResult> {
  try {
    const { error } = await supabaseAdmin
      .from('admin_requests')
      .update({
        status: 'REJECTED',
        reviewed_at: new Date().toISOString(),
        rejection_reason: reason,
        reviewed_by: reviewerId,
      })
      .eq('id', requestId)

    if (error) {
      console.error('Reject request error:', error)
      return {
        success: false,
        error: 'Gagal menolak permintaan'
      }
    }

    return {
      success: true
    }
  } catch (error) {
    console.error('Reject request error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat menolak permintaan'
    }
  }
}

/**
 * Validate password strength
 */
function validatePassword(password: string): string {
  if (password.length < 8) {
    return 'Password minimal 8 karakter'
  }
  return ''
}