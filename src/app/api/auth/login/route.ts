import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    console.log('Login API called with email:', email)

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email dan password harus diisi' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      console.error('Auth error:', authError)
      return NextResponse.json(
        { error: 'Email atau password salah' },
        { status: 401 }
      )
    }

    if (!authData.user) {
      return NextResponse.json(
        { error: 'Login gagal' },
        { status: 401 }
      )
    }

    console.log('Auth success, user ID:', authData.user.id)

    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', authData.user.id)
      .single()

    if (userError) {
      console.error('User query error:', userError)
      return NextResponse.json(
        { error: 'Data user tidak ditemukan' },
        { status: 404 }
      )
    }

    console.log('User found:', userData.email, userData.role)

    return NextResponse.json({
      success: true,
      user: {
        id: userData.id,
        email: userData.email,
      },
      role: userData.role,
      schoolId: userData.school_id,
      npsn: userData.npsn,
    })

  } catch (error) {
    console.error('Login API error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat login' },
      { status: 500 }
    )
  }
}