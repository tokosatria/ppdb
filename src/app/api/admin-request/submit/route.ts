import { NextRequest, NextResponse } from 'next/server'
import { createAdminRequest } from '@/lib/services'
import { validateAdminRequest } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validationErrors = validateAdminRequest(body)
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { error: validationErrors[0].message },
        { status: 400 }
      )
    }

    // Create admin request
    const result = await createAdminRequest(body)

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      request: result.data,
    })
  } catch (error) {
    console.error('Submit admin request error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengirim permintaan' },
      { status: 500 }
    )
  }
}
