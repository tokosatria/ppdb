import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { Statistics } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get current user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get user data to get NPSN
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('npsn, role')
      .eq('id', user.id)
      .single()

    if (userError || !userData) {
      return NextResponse.json(
        { error: 'User tidak ditemukan' },
        { status: 404 }
      )
    }

    // Build query based on role
    let query = supabase
      .from('registrations')
      .select('*')

    if (userData.role === 'school_admin' && userData.npsn) {
      query = query.eq('npsn', userData.npsn)
    }

    const { data: registrations, error } = await query

    if (error) {
      console.error('Fetch statistics error:', error)
      return NextResponse.json(
        { error: 'Gagal mengambil data statistik' },
        { status: 500 }
      )
    }

    // Calculate statistics
    const stats: Statistics = {
      total_pendaftar: registrations?.length || 0,
      pendaftar_lengkap: 0,
      pendaftar_belum_lengkap: 0,
      pendaftar_laki_laki: 0,
      pendaftar_perempuan: 0,
    }

    if (registrations) {
      for (const reg of registrations) {
        // Check if data is complete
        const requiredFields = [
          reg.nama_lengkap,
          reg.alamat,
          reg.nama_ibu_kandung,
          reg.no_hp_ibu,
        ]
        if (requiredFields.every(field => field && field.trim() !== '')) {
          stats.pendaftar_lengkap++
        } else {
          stats.pendaftar_belum_lengkap++
        }

        // Count by gender
        if (reg.jenis_kelamin === 'L') {
          stats.pendaftar_laki_laki++
        } else if (reg.jenis_kelamin === 'P') {
          stats.pendaftar_perempuan++
        }
      }
    }

    return NextResponse.json({
      success: true,
      statistics: stats,
    })
  } catch (error) {
    console.error('Fetch statistics error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengambil data' },
      { status: 500 }
    )
  }
}
