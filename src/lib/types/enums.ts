// Enums for PPDB PAUD/TK/RA

export enum Agama {
  ISLAM = 'Islam',
  KRISTEN = 'Kristen',
  KATOLIK = 'Katolik',
  HINDU = 'Hindu',
  BUDDHA = 'Buddha',
  KONGHUCU = 'Konghucu'
}

export enum Pendidikan {
  TIDAK_SEKOLAH = 'Tidak Sekolah',
  SD = 'SD/Sederajat',
  SMP = 'SMP/Sederajat',
  SMA = 'SMA/SMK/Sederajat',
  D1D2D3 = 'D1/D2/D3',
  S1 = 'S1/D4',
  S2 = 'S2',
  S3 = 'S3'
}

export enum Pekerjaan {
  TIDAK_BEKERJA = 'Tidak Bekerja',
  MENINGGAL = 'Meninggal',
  PNS = 'PNS/TNI/Polri',
  KARYAWAN_SWASTA = 'Karyawan Swasta',
  WIRAUSAHA = 'Wirausaha/Pedagang',
  PETANI = 'Petani/Peternak',
  BURUH = 'Buruh',
  GURU = 'Guru/Dosen',
  TENAGA_MEDIS = 'Tenaga Medis/Kesehatan',
  PENGACARA = 'Pengacara/Hakim/Jaksa',
  PEKERJA_SENI = 'Pekerja Seni/Budaya/Pariwisata',
  ULAMA = 'Imam/Pastor/Pendeta/Ulama',
  PELAJAR = 'Pelajar/Mahasiswa',
  IBU_RUMAH_TANGGA = 'Ibu Rumah Tangga',
  LAINNYA = 'Lainnya'
}

export enum JenisKelamin {
  LAKI_LAKI = 'L',
  PEREMPUAN = 'P'
}

export enum AdminRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  SCHOOL_ADMIN = 'SCHOOL_ADMIN'
}
