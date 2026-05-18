import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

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
    // Super admin can see all registrations

    const { data: registrations, error } = await query
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) {
      console.error('Fetch registrations error:', error)
      return NextResponse.json(
        { error: 'Gagal mengambil data pendaftar' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      registrations: registrations || [],
    })
  } catch (error) {
    console.error('Fetch registrations error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengambil data' },
      { status: 500 }
    )
  }
}
