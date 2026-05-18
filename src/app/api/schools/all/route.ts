import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

export async function GET(request: NextRequest) {
  try {
    // Using Supabase (PostgreSQL) - diaktifkan saat live
    const { data: schools, error } = await supabase
      .from('schools')
      .select('*')
      .eq('is_active', true)
      .order('nama_sekolah', { ascending: true })

    if (error) {
      console.error('Fetch all schools error:', error)
      return NextResponse.json(
        { error: 'Gagal mengambil data sekolah' },
        { status: 500 }
      )
    }

    // dimatikan saat live - Prisma/SQLite local development
    // const schools = await db.school.findMany({
    //   where: { is_active: true },
    //   orderBy: { nama_sekolah: 'asc' }
    // })

    return NextResponse.json({
      success: true,
      schools: schools || [],
    })
  } catch (error) {
    console.error('Fetch all schools error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengambil data sekolah' },
      { status: 500 }
    )
  }
}
