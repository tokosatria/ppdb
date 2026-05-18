import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const keyword = searchParams.get('keyword')

    if (!keyword || keyword.trim().length < 3) {
      return NextResponse.json(
        { error: 'Keyword harus minimal 3 karakter' },
        { status: 400 }
      )
    }

    // Using Supabase (PostgreSQL) - diaktifkan saat live
    const { data: schools, error } = await supabase
      .from('schools')
      .select('*')
      .or(`nama_sekolah.ilike.%${keyword}%,npsn.ilike.%${keyword}%`)
      .eq('is_active', true)
      .order('nama_sekolah', { ascending: true })
      .limit(20)

    if (error) {
      console.error('Search schools error:', error)
      return NextResponse.json(
        { error: 'Gagal mencari sekolah' },
        { status: 500 }
      )
    }

    // dimatikan saat live - Prisma/SQLite local development
    // const schools = await db.school.findMany({
    //   where: {
    //     AND: [
    //       { is_active: true },
    //       {
    //         OR: [
    //           { nama_sekolah: { contains: keyword } },
    //           { npsn: { contains: keyword } }
    //         ]
    //       }
    //     ]
    //   },
    //   orderBy: { nama_sekolah: 'asc' },
    //   take: 20
    // })

    return NextResponse.json({
      success: true,
      schools: schools || [],
    })
  } catch (error) {
    console.error('Search schools error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mencari sekolah' },
      { status: 500 }
    )
  }
}
