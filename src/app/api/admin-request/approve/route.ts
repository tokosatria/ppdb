import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { approveAdminRequest, rejectAdminRequest } from '@/lib/services'

export async function POST(request: NextRequest) {
  try {
    const { requestId, action, rejectionReason, password } = await request.json()

    // Validate input
    if (!requestId || !action || !['APPROVE', 'REJECT'].includes(action)) {
      return NextResponse.json({ error: 'Parameter tidak valid' }, { status: 400 })
    }

    if (action === 'REJECT' && !rejectionReason) {
      return NextResponse.json({ error: 'Alasan penolakan harus diisi' }, { status: 400 })
    }

    // 1. AMBIL TOKEN DARI HEADER (Pola aman anti-ghosting cookie)
    const authHeader = request.headers.get('Authorization')
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 2. CEK SIAPA YANG LOGIN (Menggunakan Client biasa, bukan Admin)
    const supabaseUser = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { global: { headers: { Authorization: authHeader } } }
    )

    const { data: { user }, error: authError } = await supabaseUser.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Token tidak valid' }, { status: 401 })
    }

    // 3. CEK ROLE (Gunakan Service Role untuk bypass RLS)
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { data: currentUser } = await supabaseAdmin
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (currentUser?.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Akses ditolak' }, { status: 403 })
    }

    // 4. CEK STATUS PERMINTAAN
    const { data: adminRequest, error: reqError } = await supabaseAdmin
      .from('admin_requests')
      .select('*')
      .eq('id', requestId)
      .single()

    if (reqError || !adminRequest) {
      return NextResponse.json({ error: 'Permintaan admin tidak ditemukan' }, { status: 404 })
    }

    if (adminRequest.status !== 'PENDING') {
      return NextResponse.json({ error: 'Permintaan ini sudah diproses' }, { status: 400 })
    }

    // 5. PROSES AKSI
    let result
    if (action === 'REJECT') {
      result = await rejectAdminRequest(requestId, user.id, rejectionReason)
      if (!result.success) return NextResponse.json({ error: result.error }, { status: 500 })
      return NextResponse.json({ success: true, message: 'Permintaan berhasil ditolak' })
    }

    // APPROVE action
    result = await approveAdminRequest(requestId, user.id, password)
    if (!result.success) return NextResponse.json({ error: result.error }, { status: 500 })

    return NextResponse.json({
      success: true,
      message: 'Permintaan berhasil disetujui',
      school: result.data?.school,
    })
  } catch (error) {
    console.error('Approve admin request error:', error)
    return NextResponse.json({ error: 'Terjadi kesalahan saat memproses permintaan' }, { status: 500 })
  }
}