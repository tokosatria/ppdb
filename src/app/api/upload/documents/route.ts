import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { kk, akta, npsn, namaSiswa } = body

    if (!npsn || !namaSiswa) {
      return NextResponse.json(
        { error: 'NPSN and nama siswa are required' },
        { status: 400 }
      )
    }

    // Sanitize nama siswa untuk nama file (hapus spasi dan karakter khusus)
    const sanitizedName = namaSiswa
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '_')
      .substring(0, 50)

    const supabase = createAdminClient() // Use admin client to bypass RLS
    const urls = { url_kk: null as string | null, url_akta: null as string | null }

    // Upload KK dengan path: data_kk_akta/npsn/namacalonsiswa.kk.jpg
    if (kk) {
      const kkData = kk.split(',')[1] // Remove data URL prefix
      const kkBuffer = Buffer.from(kkData, 'base64')

      const fileNameKK = `${npsn}/${sanitizedName}.kk.jpg`

      const { data: kkUpload, error: kkError } = await supabase.storage
        .from('data_kk_akta')
        .upload(fileNameKK, kkBuffer, {
          contentType: 'image/jpeg',
          upsert: true,
        })

      if (kkError) {
        console.error('Upload KK error:', kkError)
        return NextResponse.json(
          { error: 'Failed to upload KK', details: kkError.message },
          { status: 500 }
        )
      }

      const { data: kkUrlData } = supabase.storage
        .from('data_kk_akta')
        .getPublicUrl(kkUpload.path)

      urls.url_kk = kkUrlData.publicUrl
    }

    // Upload Akta dengan path: data_kk_akta/npsn/namacalonsiswa.akta.jpg
    if (akta) {
      const aktaData = akta.split(',')[1] // Remove data URL prefix
      const aktaBuffer = Buffer.from(aktaData, 'base64')

      const fileNameAkta = `${npsn}/${sanitizedName}.akta.jpg`

      const { data: aktaUpload, error: aktaError } = await supabase.storage
        .from('data_kk_akta')
        .upload(fileNameAkta, aktaBuffer, {
          contentType: 'image/jpeg',
          upsert: true,
        })

      if (aktaError) {
        console.error('Upload Akta error:', aktaError)
        return NextResponse.json(
          { error: 'Failed to upload Akta', details: aktaError.message },
          { status: 500 }
        )
      }

      const { data: aktaUrlData } = supabase.storage
        .from('data_kk_akta')
        .getPublicUrl(aktaUpload.path)

      urls.url_akta = aktaUrlData.publicUrl
    }

    return NextResponse.json(urls)
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Upload failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
