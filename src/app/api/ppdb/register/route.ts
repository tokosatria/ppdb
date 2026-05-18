import { NextRequest, NextResponse } from 'next/server'
import { registerPPDB } from '@/lib/services'
import { validatePPDBRegistration } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validationErrors = validatePPDBRegistration(body)
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { error: validationErrors[0].message },
        { status: 400 }
      )
    }

    // Register PPDB
    const result = await registerPPDB(body)

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: result.error?.includes('tidak ditemukan') ? 404 : 500 }
      )
    }

    return NextResponse.json({
      success: true,
      registration: result.data,
      nomor_pendaftaran: result.nomor_pendaftaran,
    })
  } catch (error) {
    console.error('PPDB registration error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mendaftar' },
      { status: 500 }
    )
  }
}
