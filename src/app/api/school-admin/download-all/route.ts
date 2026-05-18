import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import JSZip from 'jszip'
import * as XLSX from 'xlsx'

// Gunakan Service Role Key supaya kebal RLS (Hanya boleh jalan di Backend!)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(request: NextRequest) {
  try {
    // 1. AMBIL TOKEN DARI COOKIE (Otentikasi User yang login)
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

    // 3. CEK ROLE & NPSN USER DI DATABASE
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('users')
      .select('role, npsn')
      .eq('id', user.id)
      .single()

    if (profileError || !profile || profile.role !== 'SCHOOL_ADMIN' || !profile.npsn) {
      return NextResponse.json({ error: 'Akses ditolak, hanya untuk Admin Sekolah' }, { status: 403 })
    }

    const npsn = profile.npsn

    // 4. AMBIL DATA SEKOLAH (UNTUK NAMA FILE)
    const { data: school } = await supabaseAdmin
      .from('schools')
      .select('nama_sekolah')
      .eq('npsn', npsn)
      .single()

    // 5. AMBIL DATA PENDAFTARAN DARI DB
    const { data: registrations, error: regError } = await supabaseAdmin
      .from('registrations')
      .select('*')
      .eq('npsn', npsn)
      .order('created_at', { ascending: false })

    if (regError) throw new Error('Gagal mengambil data pendaftaran')

// 6. BUAT FILE EXCEL (SEMUA KOLOM KEUALI URL KK & AKTA)
    const worksheetData = (registrations || []).map((reg: any, index: number) => ({
      'No': index + 1,
      'Nomor Pendaftaran': reg.nomor_pendaftaran || '',
      'Nama Lengkap': reg.nama_lengkap || '',
      'NIK': reg.nik || '',
      'Jenis Kelamin': reg.jenis_kelamin || '',
      'Tempat Lahir': reg.tempat_lahir || '',
      'Tanggal Lahir': reg.tanggal_lahir || '',
      'Agama': reg.agama || '',
      'Kewarganegaraan': reg.kewarganegaraan || '',
      'Alamat': reg.alamat || '',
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
      'Nama Ibu Kandung': reg.nama_ibu_kandung || '',
      'Tahun Lahir Ibu': reg.tahun_lahir_ibu || '',
      'NIK Ibu': reg.nik_ibu || '',
      'Pendidikan Ibu': reg.pendidikan_ibu || '',
      'Pekerjaan Ibu': reg.pekerjaan_ibu || '',
      'Penghasilan Ibu/Bulan': reg.penghasilan_ibu_per_bulan || '',
      'No HP Ibu': reg.no_hp_ibu || '',
      'Nama Ayah': reg.nama_ayah || '',
      'Tahun Lahir Ayah': reg.tahun_lahir_ayah || '',
      'NIK Ayah': reg.nik_ayah || '',
      'Pendidikan Ayah': reg.pendidikan_ayah || '',
      'Pekerjaan Ayah': reg.pekerjaan_ayah || '',
      'Penghasilan Ayah/Bulan': reg.penghasilan_ayah_per_bulan || '',
      'No HP Ayah': reg.no_hp_ayah || '',
      'Ada Wali': reg.ada_wali ? 'Ya' : 'Tidak',
      'Nama Wali': reg.nama_wali || '',
      'Hubungan Wali': reg.hubungan_wali || '',
      'Pekerjaan Wali': reg.pekerjaan_wali || '',
      'Penghasilan Wali/Bulan': reg.penghasilan_wali_per_bulan || '',
      'No HP Wali': reg.no_hp_wali || '',
      'Tahun Lahir Wali': reg.tahun_lahir_wali || '',
      'Berat Badan (kg)': reg.berat_badan_kg || '',
      'Tinggi Badan (cm)': reg.tinggi_badan_cm || '',
      'Tanggal Daftar': new Date(reg.created_at).toLocaleString('id-ID'),
    }))

    const worksheet = XLSX.utils.json_to_sheet(worksheetData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data PPDB')
    const excelBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' })

    // 7. INISIALISASI ZIP
    const zip = new JSZip()
    
    // Masukkan Excel ke dalam ZIP
    zip.file(`Data_PPDB_${school?.nama_sekolah || npsn}.xlsx`, excelBuffer)

    // 8. AMBIL FILE GAMBAR DARI STORAGE (HANYA FOLDER NPSN INI!)
    const { data: files, error: listError } = await supabaseAdmin
      .storage
      .from('data_kk_akta')
      .list(npsn) // <- INI RAHASIA KEAMANANNYA! Hanya ambil folder NPSN yang login

    if (!listError && files && files.length > 0) {
      const kkFolder = zip.folder('Dokumen_KK')
      const aktaFolder = zip.folder('Dokumen_Akta')

      for (const file of files) {
        // Skip jika itu adalah sub-folder (bukan file)
        if (file.id) { 
          const { data: fileData, error: downloadError } = await supabaseAdmin
            .storage
            .from('data_kk_akta')
            .download(`${npsn}/${file.name}`)

          if (!downloadError && fileData) {
            const buffer = Buffer.from(await fileData.arrayBuffer())
            
            // Pisahkan berdasarkan ekstensi file
            if (file.name.toLowerCase().endsWith('.kk.jpg') || file.name.toLowerCase().endsWith('.kk.png') || file.name.toLowerCase().endsWith('.kk.jpeg')) {
              kkFolder?.file(file.name, buffer)
            } else {
              aktaFolder?.file(file.name, buffer)
            }
          }
        }
      }
    }

    // 9. GENERATE ZIP DAN KIRIM KE USER
    const zipBuffer = await zip.generateAsync({ type: 'arraybuffer' })
    
    const safeSchoolName = (school?.nama_sekolah || npsn).replace(/[^a-zA-Z0-9]/g, '_')

    return new NextResponse(zipBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="PPDB_Lengkap_${safeSchoolName}.zip"`,
      },
    })

  } catch (error: any) {
    console.error('Download ZIP error:', error)
    return NextResponse.json(
      { error: error.message || 'Gagal menyiapkan file download' },
      { status: 500 }
    )
  }
}