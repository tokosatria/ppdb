// Database Types for PPDB PAUD/TK/RA

export interface AdminRequest {
  id: string;
  npsn: string;
  nama_lengkap: string;
  email: string;
  no_hp: string;
  username_desired: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rejection_reason?: string;
  reviewed_by?: string;
  reviewed_at?: string;
  created_auth_uid?: string;
  created_at: string;
  updated_at?: string;
  nama_sekolah: string;
}

export interface School {
  id: string;
  npsn: string;
  nama_sekolah: string;
  is_active: boolean;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  role: 'SUPER_ADMIN' | 'SCHOOL_ADMIN';
  npsn?: string;
  created_at: string;
  updated_at?: string;
}

export interface Registration {
  id: string;
  nomor_pendaftaran: string;
  npsn: string;
  nama_lengkap: string;
  nik?: string;
  jenis_kelamin?: 'L' | 'P';
  tempat_lahir?: string;
  tanggal_lahir?: string;
  agama?: string;
  kewarganegaraan?: string;
  alamat: string;
  rt?: string;
  rw?: string;
  kode_pos?: string;
  kelurahan?: string;
  kecamatan?: string;
  kabupaten_kota?: string;
  provinsi?: string;
  tinggal_bersama?: string;
  jenis_tinggal?: string;
  moda_transportasi?: string;
  jarak_tempuh_m?: number;
  nama_ibu_kandung: string;
  tahun_lahir_ibu?: number;
  nik_ibu?: string;
  pendidikan_ibu?: string;
  pekerjaan_ibu?: string;
  penghasilan_ibu_per_bulan?: number;
  no_hp_ibu: string;
  nama_ayah?: string;
  tahun_lahir_ayah?: number;
  nik_ayah?: string;
  pendidikan_ayah?: string;
  pekerjaan_ayah?: string;
  penghasilan_ayah_per_bulan?: number;
  no_hp_ayah?: string;
  ada_wali?: boolean;
  nama_wali?: string;
  hubungan_wali?: string;
  pekerjaan_wali?: string;
  penghasilan_wali_per_bulan?: number;
  no_hp_wali?: string;
  tahun_lahir_wali?: number;
  berat_badan_kg?: number;
  tinggi_badan_cm?: number;
  url_kk?: string;
  url_akta?: string;
  created_at?: string;
}

export interface PPDBFormData extends Omit<Registration, 'id' | 'nomor_pendaftaran' | 'created_at'> {
  file_kk?: File;
  file_akta?: File;
}

export interface Statistics {
  total_pendaftar: number;
  pendaftar_lengkap: number;
  pendaftar_belum_lengkap: number;
  pendaftar_laki_laki: number;
  pendaftar_perempuan: number;
}
