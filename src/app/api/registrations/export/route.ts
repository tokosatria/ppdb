import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import * as XLSX from 'xlsx'

export async function POST(request: NextRequest) {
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
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Export registrations error:', error)
      return NextResponse.json(
        { error: 'Gagal mengambil data pendaftar' },
        { status: 500 }
      )
    }

    // Prepare data for Excel export
    const exportData = (registrations || []).map((reg: any) => ({
      'No. Pendaftaran': reg.nomor_pendaftaran,
      'Nama Lengkap': reg.nama_lengkap,
      'NIK': reg.nik || '',
      'Jenis Kelamin': reg.jenis_kelamin === 'L' ? 'Laki-laki' : reg.jenis_kelamin === 'P' ? 'Perempuan' : '',
      'Tempat Lahir': reg.tempat_lahir || '',
      'Tanggal Lahir': reg.tanggal_lahir || '',
      'Agama': reg.agama || '',
      'Kewarganegaraan': reg.kewarganegaraan || '',
      'Alamat': reg.alamat,
      'RT': reg.rt || '',
      'RW': reg.rw || '',
      'Kode Pos': reg.kode_pos || '',
      'Kelurahan': reg.kelurahan || '',
      'Kecamatan': reg.kecamatan || '',
      'Kabupaten/Kota': reg.kabupaten_kota || '',
      'Provinsi': reg.provinsi || '',
      'Tinggal Bersama': reg.tinggal_bersama || '',
      'Jenis Tinggal': reg.jenis_tinggal || '',
      'Moda Transportasi': reg.moda_transportasi || '',
      'Jarak Tempuh (m)': reg.jarak_tempuh_m || '',
      'Nama Ibu': reg.nama_ibu_kandung,
      'Tahun Lahir Ibu': reg.tahun_lahir_ibu || '',
      'NIK Ibu': reg.nik_ibu || '',
      'Pendidikan Ibu': reg.pendidikan_ibu || '',
      'Pekerjaan Ibu': reg.pekerjaan_ibu || '',
      'Penghasilan Ibu': reg.penghasilan_ibu_per_bulan || '',
      'No. HP Ibu': reg.no_hp_ibu,
      'Nama Ayah': reg.nama_ayah || '',
      'Tahun Lahir Ayah': reg.tahun_lahir_ayah || '',
      'NIK Ayah': reg.nik_ayah || '',
      'Pendidikan Ayah': reg.pendidikan_ayah || '',
      'Pekerjaan Ayah': reg.pekerjaan_ayah || '',
      'Penghasilan Ayah': reg.penghasilan_ayah_per_bulan || '',
      'No. HP Ayah': reg.no_hp_ayah || '',
      'Ada Wali': reg.ada_wali ? 'Ya' : 'Tidak',
      'Nama Wali': reg.nama_wali || '',
      'Hubungan Wali': reg.hubungan_wali || '',
      'Pekerjaan Wali': reg.pekerjaan_wali || '',
      'No. HP Wali': reg.no_hp_wali || '',
      'Tahun Lahir Wali': reg.tahun_lahir_wali || '',
      'Berat Badan (kg)': reg.berat_badan_kg || '',
      'Tinggi Badan (cm)': reg.tinggi_badan_cm || '',
      'URL KK': reg.url_kk || '',
      'URL Akta': reg.url_akta || '',
      'Tanggal Daftar': reg.created_at ? new Date(reg.created_at).toLocaleString('id-ID') : '',
    }))

    // Create workbook and worksheet
    const worksheet = XLSX.utils.json_to_sheet(exportData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data Pendaftar')

    // Generate buffer
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' })

    // Return as file
    return new NextResponse(buffer as any, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="ppdb_export_${new Date().toISOString().split('T')[0]}.xlsx"`,
      },
    })
  } catch (error) {
    console.error('Export registrations error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengekspor data' },
      { status: 500 }
    )
  }
}
