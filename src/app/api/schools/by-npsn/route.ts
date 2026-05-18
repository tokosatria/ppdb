import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const npsn = searchParams.get('npsn')

    if (!npsn) {
      return NextResponse.json(
        { error: 'NPSN harus diisi' },
        { status: 400 }
      )
    }

    // Get school by NPSN
    const { data: school, error } = await supabase
      .from('schools')
      .select('*')
      .eq('npsn', npsn)
      .eq('is_active', true)
      .single()

    if (error || !school) {
      return NextResponse.json(
        { error: 'Sekolah tidak ditemukan' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      school,
    })
  } catch (error) {
    console.error('Get school error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengambil data sekolah' },
      { status: 500 }
    )
  }
}
