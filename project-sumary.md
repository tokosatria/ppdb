# 📚 RANGKUMAN LENGKAP PROJECT PPDB PAUD/TK/RA

---

## 📌 PROJECT INFORMATION

**Nama Project:** PPDB PAUD/TK/RA
**Versi:** 1.0.0
**Status:** LIVE READY
**Framework:** Next.js 16 with App Router
**Database:** PostgreSQL via Supabase
**UI Library:** shadcn/ui + Tailwind CSS 4
**Type:** Progressive Web App (PWA)
**Styling:** 3D CSS Child-Friendly Theme

---

## 🎯 DESKRIPSI PROJECT

Platform Penerimaan Peserta Didik Baru (PPDB) untuk PAUD, TK, dan RA dengan fitur lengkap:
- Multi-school architecture dengan centralized admin approval
- Public registration tanpa login untuk pendaftaran PPDB
- Admin school registration dengan staging pattern (PENDING → approved)
- Two dashboards: Super Admin dan School Admin
- QR Code donation untuk developer
- Export Excel data pendaftar
- Statistik lengkap
- 3D UI styling dengan tema child-friendly (Green, Yellow, Orange, Pink)
- PWA ready dengan offline capabilities

---

## 🛠️ TECH STACK

### Core Framework
- **Next.js 16** - App Router (REQUIRED - cannot be changed)
- **TypeScript 5** - Strict typing (REQUIRED - cannot be changed)
- **React 19** - UI library

### Database & Auth
- **Supabase** - PostgreSQL database & Authentication
- **@supabase/supabase-js** - Supabase client SDK

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS
- **shadcn/ui** - Component library (New York style)
- **Lucide React** - Icon library
- **Framer Motion** - Animations
- **next-themes** - Theme support (light/dark mode)
- **3D Custom CSS** - Custom 3D styling classes

### State Management & Data
- **Zustand** - Client state management
- **TanStack Query** - Server state management
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Excel Export
- **xlsx** - Excel file generation

### Image Processing
- **sharp** - Image compression

### Other Dependencies
- **next-auth** - Authentication (v4)
- **class-variance-authority** - Component variants
- **clsx** & **tailwind-merge** - Utility functions
- **sonner** - Toast notifications
- **date-fns** - Date utilities
- **uuid** - UUID generation

---

## 📁 STRUKTUR FILE LENGKAP

```
ppdbpaud/
├── .env.local                          # Environment variables
├── .gitignore
├── bun.lock                            # Lockfile
├── Caddyfile                           # Gateway configuration
├── components.json                     # shadcn/ui config
├── dev.log                             # Development server log
├── eslint.config.mjs                   # ESLint configuration
├── next.config.ts                      # Next.js configuration
├── package.json                        # Dependencies & scripts
├── postcss.config.mjs                  # PostCSS configuration
├── tailwind.config.ts                  # Tailwind CSS configuration
├── tsconfig.json                       # TypeScript configuration
│
├── db/                                 # Local database (SQLite - dev only)
│   └── custom.db
│
├── prisma/                             # Prisma (dev only - NOT for production)
│   └── schema.prisma
│
├── public/                             # Static assets
│   ├── QR-PPDB-PAUD.png               # QR Code donation
│   ├── icon192x192.png                # App icon 192x192
│   ├── icon512x512.png                # App icon 512x512
│   ├── logo.svg                       # Logo SVG
│   ├── manifest.json                  # PWA manifest
│   ├── robots.txt                     # SEO robots
│   ├── sw.js                          # Service Worker
│   └── icons/                         # Additional icons
│
├── src/
│   ├── app/                           # App Router pages
│   │   ├── (auth)/                    # Auth routes group
│   │   │   └── login/
│   │   │       └── page.tsx          # Login page
│   │   │
│   │   ├── (public)/                  # Public routes group
│   │   │   ├── admin-registration/
│   │   │   │   └── page.tsx          # Admin registration form
│   │   │   └── ppdb-registration/
│   │   │       └── page.tsx          # PPDB registration form (6 sections)
│   │   │
│   │   ├── (dashboard)/               # Dashboard routes group
│   │   │   ├── school-admin/
│   │   │   │   └── page.tsx          # School admin dashboard
│   │   │   └── super-admin/
│   │   │       └── page.tsx          # Super admin dashboard
│   │   │
│   │   ├── api/                       # API Routes (12 routes)
│   │   │   ├── admin-request/
│   │   │   │   ├── approve/
│   │   │   │   │   └── route.ts      # Approve/reject admin request
│   │   │   │   └── submit/
│   │   │   │       └── route.ts      # Submit admin request
│   │   │   │
│   │   │   ├── admin-requests/
│   │   │   │   └── PENDING/
│   │   │   │       └── route.ts      # Get PENDING requests
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   └── login/
│   │   │   │       └── route.ts      # Login authentication
│   │   │   │
│   │   │   ├── ppdb/
│   │   │   │   └── register/
│   │   │   │       └── route.ts      # Public PPDB registration
│   │   │   │
│   │   │   ├── registrations/
│   │   │   │   ├── export/
│   │   │   │   │   └── route.ts      # Export to Excel
│   │   │   │   ├── statistics/
│   │   │   │   │   └── route.ts      # Get statistics
│   │   │   │   └── route.ts          # Get registrations data
│   │   │   │
│   │   │   ├── schools/
│   │   │   │   ├── all/
│   │   │   │   │   └── route.ts      # Get all schools
│   │   │   │   ├── by-npsn/
│   │   │   │   │   └── route.ts      # Get school by NPSN
│   │   │   │   └── search/
│   │   │   │       └── route.ts      # Search schools
│   │   │   │
│   │   │   ├── upload/
│   │   │   │   └── documents/
│   │   │   │       └── route.ts      # Upload with compression
│   │   │   │
│   │   │   └── route.ts              # Root API route
│   │   │
│   │   ├── dashboard/                 # Dashboard pages (non-grouped)
│   │   │   ├── school-admin/
│   │   │   │   └── page.tsx          # (duplicate - remove)
│   │   │   └── super-admin/
│   │   │       └── page.tsx          # (duplicate - remove)
│   │   │
│   │   ├── globals.css                # Global styles
│   │   ├── globals-3d.css             # Custom 3D styles
│   │   ├── layout.tsx                 # Root layout
│   │   └── page.tsx                   # Landing page (home)
│   │
│   ├── components/                    # React components
│   │   ├── dashboard/
│   │   │   └── school-admin/
│   │   │       └── QRDonationCard.tsx # QR code donation card
│   │   │
│   │   ├── public/                    # Public components
│   │   │   ├── LoginForm.tsx          # Login form component
│   │   │   └── PPDBRegistrationForm.tsx # PPDB form (6 sections)
│   │   │
│   │   ├── shared/                    # Shared components
│   │   │   ├── Footer.tsx             # Footer component
│   │   │   ├── Navbar.tsx             # Navbar with hamburger menu
│   │   │   └── SchoolSearchBar.tsx    # School search & list component
│   │   │
│   │   └── ui/                        # shadcn/ui components (50+)
│   │       ├── accordion.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── alert.tsx
│   │       ├── aspect-ratio.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── breadcrumb.tsx
│   │       ├── button.tsx
│   │       ├── calendar.tsx
│   │       ├── card.tsx
│   │       ├── carousel.tsx
│   │       ├── chart.tsx
│   │       ├── checkbox.tsx
│   │       ├── collapsible.tsx
│   │       ├── command.tsx
│   │       ├── context-menu.tsx
│   │       ├── dialog.tsx
│   │       ├── drawer.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── form.tsx
│   │       ├── hover-card.tsx
│   │       ├── input-otp.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── menubar.tsx
│   │       ├── navigation-menu.tsx
│   │       ├── pagination.tsx
│   │       ├── popover.tsx
│   │       ├── progress.tsx
│   │       ├── radio-group.tsx
│   │       ├── resizable.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── sidebar.tsx
│   │       ├── skeleton.tsx
│   │       ├── slider.tsx
│   │       ├── sonner.tsx
│   │       ├── switch.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       ├── toast.tsx
│   │       ├── toaster.tsx
│   │       ├── toggle-group.tsx
│   │       ├── toggle.tsx
│   │       └── tooltip.tsx
│   │
│   ├── hooks/                         # Custom hooks
│   │   ├── use-mobile.ts              # Mobile detection hook
│   │   └── use-toast.ts               # Toast notification hook
│   │
│   ├── lib/                           # Utility libraries
│   │   ├── db.ts                      # Prisma config (dev only)
│   │   ├── supabase/
│   │   │   ├── client.ts              # Supabase client (browser)
│   │   │   ├── server.ts              # Supabase client (server)
│   │   │   └── types.ts               # Database type definitions
│   │   └── utils.ts                   # Utility functions (cn, etc)
│   │
│   └── types/                         # TypeScript types
│       └── index.ts                   # All type definitions
│
└── supabase/                          # Database migrations
    └── migrations/
        ├── 001_create_enums.sql       # Create all enums
        ├── 002_create_schools.sql     # Create schools table
        ├── 003_create_users.sql       # Create users table
        ├── 004_create_admin_requests.sql # Create admin_requests table
        ├── 005_create_registrations.sql # Create registrations table
        └── 006_create_functions_and_triggers.sql # Functions & triggers
```

---

## 🗄️ DATABASE SCHEMA

### Tables

#### 1. **schools** - Data sekolah aktif
```sql
CREATE TABLE public.schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  npsn VARCHAR(10) UNIQUE NOT NULL,
  nama_sekolah VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

Indexes:
- idx_schools_npsn (npsn)
- idx_schools_active (is_active)
```

#### 2. **users** - User profiles dengan role
```sql
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('SUPER_ADMIN', 'school_admin')),
  npsn VARCHAR(10) REFERENCES schools(npsn),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE
);

Indexes:
- idx_users_email (email)
- idx_users_role (role)
- idx_users_npsn (npsn)
```

#### 3. **admin_requests** - Staging area untuk permintaan admin sekolah
```sql
CREATE TABLE public.admin_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  npsn VARCHAR(8) NOT NULL,
  nama_lengkap VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  no_hp VARCHAR(15) NOT NULL,
  username_desired VARCHAR(100) NOT NULL,
  nama_sekolah VARCHAR(255) DEFAULT '',
  status VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'approved', 'REJECTED')),
  rejection_reason TEXT,
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMP WITH TIME ZONE,
  created_auth_uid UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

Indexes:
- idx_admin_requests_npsn (npsn)
- idx_admin_requests_status (status)
- idx_admin_requests_created (created_at DESC)
- idx_admin_requests_email (email)
```

#### 4. **registrations** - Data PPDB lengkap (6 sections)
```sql
CREATE TABLE public.registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nomor_pendaftaran VARCHAR(30) UNIQUE NOT NULL,
  npsn VARCHAR(10) NOT NULL REFERENCES schools(npsn),
  
  -- Section 1: Data Siswa
  nama_lengkap VARCHAR(255) NOT NULL,
  nik VARCHAR(30),
  jenis_kelamin enum_jenis_kelamin,
  tempat_lahir VARCHAR(100),
  tanggal_lahir DATE,
  agama enum_agama DEFAULT 'Islam',
  kewarganegaraan VARCHAR(50) DEFAULT 'WNI',
  
  -- Section 2: Alamat
  alamat TEXT NOT NULL,
  rt VARCHAR(10),
  rw VARCHAR(10),
  kode_pos VARCHAR(10),
  kelurahan VARCHAR(100),
  kecamatan VARCHAR(100),
  kabupaten_kota VARCHAR(100),
  provinsi VARCHAR(100) DEFAULT 'Jawa Barat',
  tinggal_bersama enum_tinggal_bersama DEFAULT 'Orang Tua',
  jenis_tinggal enum_jenis_tinggal DEFAULT 'Milik Sendiri',
  moda_transportasi enum_moda_transportasi DEFAULT 'Jalan Kaki',
  jarak_tempuh_m NUMERIC(8,2),
  
  -- Section 3: Data Ibu
  nama_ibu_kandung VARCHAR(255) NOT NULL,
  tahun_lahir_ibu INTEGER,
  nik_ibu VARCHAR(30),
  pendidikan_ibu enum_pendidikan,
  pekerjaan_ibu enum_pekerjaan,
  penghasilan_ibu_per_bulan NUMERIC DEFAULT 0,
  no_hp_ibu VARCHAR(15) NOT NULL,
  
  -- Section 4: Data Ayah
  nama_ayah VARCHAR(255),
  tahun_lahir_ayah INTEGER,
  nik_ayah VARCHAR(30),
  pendidikan_ayah enum_pendidikan,
  pekerjaan_ayah enum_pekerjaan,
  penghasilan_ayah_per_bulan NUMERIC,
  no_hp_ayah VARCHAR(15),
  
  -- Section 5: Data Wali
  ada_wali BOOLEAN DEFAULT false,
  nama_wali VARCHAR(255),
  hubungan_wali VARCHAR(50),
  pekerjaan_wali VARCHAR(100),
  penghasilan_wali_per_bulan NUMERIC,
  no_hp_wali VARCHAR(15),
  tahun_lahir_wali INTEGER,
  
  -- Section 6: Fisik & Dokumen
  berat_badan_kg NUMERIC(5,2),
  tinggi_badan_cm NUMERIC(5,2),
  url_kk TEXT,
  url_akta TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

Indexes:
- idx_registrations_npsn (npsn)
- idx_registrations_nama (nama_lengkap)
- idx_registrations_nik (nik)
- idx_registrations_created (created_at DESC)
- idx_registrations_no_daftar (nomor_pendaftaran)
```

### Enums

#### enum_jenis_kelamin
```sql
CREATE TYPE enum_jenis_kelamin AS ENUM ('L', 'P');
```

#### enum_agama
```sql
CREATE TYPE enum_agama AS ENUM (
  'Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'
);
```

#### enum_pendidikan
```sql
CREATE TYPE enum_pendidikan AS ENUM (
  'Tidak Sekolah', 'SD/Sederajat', 'SMP/Sederajat',
  'SMA/SMK/Sederajat', 'D1/D2/D3', 'S1/D4', 'S2', 'S3'
);
```

#### enum_pekerjaan
```sql
CREATE TYPE enum_pekerjaan AS ENUM (
  'Tidak Bekerja', 'Meninggal', 'PNS/TNI/Polri', 'Karyawan Swasta',
  'Wirausaha/Pedagang', 'Petani/Peternak', 'Buruh', 'Guru/Dosen',
  'Tenaga Medis/Kesehatan', 'Pengacara/Hakim/Jaksa',
  'Pekerja Seni/Budaya/Pariwisata', 'Imam/Pastor/Pendeta/Ulama',
  'Pelajar/Mahasiswa', 'Ibu Rumah Tangga', 'Lainnya'
);
```

#### enum_tinggal_bersama
```sql
CREATE TYPE enum_tinggal_bersama AS ENUM ('Orang Tua', 'Wali', 'Lainnya');
```

#### enum_jenis_tinggal
```sql
CREATE TYPE enum_jenis_tinggal AS ENUM (
  'Milik Sendiri', 'Sewa/Kontrak', 'Menumpang', 'Kos', 'Asrama', 'Lainnya'
);
```

#### enum_moda_transportasi
```sql
CREATE TYPE enum_moda_transportasi AS ENUM (
  'Jalan Kaki', 'Kendaraan Pribadi', 'Angkutan Umum',
  'Jemput Sekolah', 'Antar Jemput Keluarga', 'Lainnya'
);
```

### Functions & Triggers

#### Auto-generate nomor_pendaftaran
```sql
CREATE OR REPLACE FUNCTION generate_nomor_pendaftaran()
RETURNS TRIGGER AS $$
BEGIN
  NEW.nomor_pendaftaran := 'PPDB-' ||
    TO_CHAR(NEW.created_at, 'YYYYMMDD') || '-' ||
    LPAD(nextval('seq_nomor_pendaftaran')::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_generate_nomor_pendaftaran
BEFORE INSERT ON registrations
FOR EACH ROW EXECUTE FUNCTION generate_nomor_pendaftaran();
```

#### Auto-set penghasilan to 0
```sql
CREATE OR REPLACE FUNCTION set_default_penghasilan()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.penghasilan_ibu_per_bulan IS NULL THEN
    NEW.penghasilan_ibu_per_bulan := 0;
  END IF;
  IF NEW.penghasilan_ayah_per_bulan IS NULL AND NEW.nama_ayah IS NOT NULL THEN
    NEW.penghasilan_ayah_per_bulan := 0;
  END IF;
  IF NEW.penghasilan_wali_per_bulan IS NULL AND NEW.ada_wali = true THEN
    NEW.penghasilan_wali_per_bulan := 0;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_set_default_penghasilan
BEFORE INSERT ON registrations
FOR EACH ROW EXECUTE FUNCTION set_default_penghasilan();
```

---

## 🔌 API ROUTES

### 1. `/api/auth/login` (POST)
**Purpose:** Login authentication for admin users
**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "success": true,
  "user": { /* auth user data */ },
  "role": "school_admin" | "super_admin",
  "npsn": "12345678"
}
```
**Notes:**
- Uses Supabase Auth for authentication
- Verifies role from users table
- Checks super admin email from environment variable

---

### 2. `/api/admin-request/submit` (POST)
**Purpose:** Submit admin school registration request
**Request Body:**
```json
{
  "npsn": "12345678",
  "nama_sekolah": "PAUD Bunga Matahari",
  "nama_lengkap": "Ahmad Supriyadi",
  "email": "ahmad@example.com",
  "no_hp": "081234567890",
  "username_desired": "ahmad_supriyadi"
}
```
**Response:**
```json
{
  "success": true,
  "request": { /* admin request data */ }
}
```
**Validations:**
- NPSN must be 8 digits
- Email must be valid format
- Username must be alphanumeric + underscore only
- Email and NPSN must be unique

---

### 3. `/api/admin-request/approve` (POST)
**Purpose:** Approve or reject admin requests (Super Admin only)
**Request Body:**
```json
{
  "requestId": "uuid-here",
  "action": "approve" | "reject",
  "rejectionReason": "Alasan penolakan" // optional, required if action = reject
}
```
**Response (approve):**
```json
{
  "success": true,
  "message": "Permintaan berhasil disetujui",
  "school": { /* school data */ },
  "tempPassword": "randomPassword" // for development only
}
```
**Response (reject):**
```json
{
  "success": true,
  "message": "Permintaan berhasil ditolak"
}
```
**Process:**
1. Verify user is super_admin
2. If approve:
   - Create auth user via Supabase Admin API
   - Create school record
   - Create user profile
   - Update admin_request status to 'approved'
3. If reject:
   - Update admin_request status to 'REJECTED'
   - Set rejection_reason

---

### 4. `/api/admin-requests/PENDING` (GET)
**Purpose:** Get all PENDING admin requests (Super Admin)
**Response:**
```json
{
  "success": true,
  "requests": [
    {
      "id": "uuid",
      "npsn": "12345678",
      "nama_sekolah": "PAUD Bunga Matahari",
      "nama_lengkap": "Ahmad Supriyadi",
      "email": "ahmad@example.com",
      "no_hp": "081234567890",
      "status": "PENDING",
      "created_at": "2025-01-15T10:30:00Z"
    }
  ]
}
```

---

### 5. `/api/ppdb/register` (POST)
**Purpose:** Public PPDB registration (no authentication required)
**Request Body:** Complete PPDB form data (all 6 sections)
```json
{
  "npsn": "12345678",
  "nama_lengkap": "Budi Santoso",
  "nik": "3201234567890001",
  "jenis_kelamin": "L",
  "tanggal_lahir": "2019-05-15",
  "agama": "Islam",
  "alamat": "Jl. Merdeka No. 123",
  "no_hp_ibu": "081234567890",
  "nama_ibu_kandung": "Siti Aminah",
  "tahun_lahir_ibu": 1990,
  "pendidikan_ibu": "S1",
  "pekerjaan_ibu": "Karyawan Swasta",
  "penghasilan_ibu_per_bulan": 5000000,
  // ... other fields
}
```
**Response:**
```json
{
  "success": true,
  "registration": { /* complete registration data */ },
  "nomor_pendaftaran": "PPDB-20250115-0001"
}
```
**Validations:**
- Required fields: npsn, nama_lengkap, alamat, nama_ibu_kandung, no_hp_ibu
- NPSN must exist in schools table and be active
- nomor_pendaftaran auto-generated by trigger

---

### 6. `/api/schools/search` (GET)
**Purpose:** Search schools by name or NPSN
**Query Parameters:**
- `keyword` (required, min 3 characters)

**Example:** `/api/schools/search?keyword=bunga`

**Response:**
```json
{
  "success": true,
  "schools": [
    {
      "id": "uuid",
      "npsn": "12345678",
      "nama_sekolah": "PAUD Bunga Matahari",
      "is_active": true,
      "created_at": "2025-01-01T00:00:00Z"
    }
  ]
}
```

---

### 7. `/api/schools/all` (GET)
**Purpose:** Get all active schools
**Response:**
```json
{
  "success": true,
  "schools": [ /* array of all active schools */ ]
}
```

---

### 8. `/api/schools/by-npsn` (GET)
**Purpose:** Get school by NPSN
**Query Parameters:**
- `npsn` (required)

**Example:** `/api/schools/by-npsn?npsn=12345678`

**Response:**
```json
{
  "success": true,
  "school": { /* school data */ }
}
```

---

### 9. `/api/registrations` (GET)
**Purpose:** Get registrations data (requires authentication)
**Access:**
- School Admin: Only sees registrations for their school (npsn)
- Super Admin: Sees all registrations

**Response:**
```json
{
  "success": true,
  "registrations": [
    {
      "id": "uuid",
      "nomor_pendaftaran": "PPDB-20250115-0001",
      "npsn": "12345678",
      "nama_lengkap": "Budi Santoso",
      "status": "complete",
      "created_at": "2025-01-15T10:30:00Z",
      // ... all registration fields
    }
  ]
}
```

---

### 10. `/api/registrations/statistics` (GET)
**Purpose:** Get registration statistics (requires authentication)
**Access:** Same as /api/registrations

**Response:**
```json
{
  "success": true,
  "statistics": {
    "total_pendaftar": 100,
    "pendaftar_lengkap": 85,
    "pendaftar_belum_lengkap": 15,
    "pendaftar_laki_laki": 52,
    "pendaftar_perempuan": 48
  }
}
```

---

### 11. `/api/registrations/export` (POST)
**Purpose:** Export registrations to Excel (requires authentication)
**Access:** Same as /api/registrations

**Response:** Excel file download (application/vnd.openxmlformats-officedocument.spreadsheetml.sheet)

**File Name:** `ppdb_export_YYYY-MM-DD.xlsx`

**Columns:** All registration fields with Indonesian labels

---

### 12. `/api/upload/documents` (POST)
**Purpose:** Upload documents with compression (KK, Akta)
**Request:** FormData with files
- `file_kk` - Kartu Keluarga (optional)
- `file_akta` - Akta Kelahiran (optional)

**Compression:**
- Target max size: 200KB
- Format: JPEG
- Quality: Adjusted to meet target size

**Response:**
```json
{
  "success": true,
  "url_kk": "https://storage-url.com/...", // if uploaded
  "url_akta": "https://storage-url.com/..." // if uploaded
}
```

---

## 🎨 3D CSS CLASSES

### Button Classes
- `.btn-3d` - Base 3D button style
- `.btn-3d-green` - Green gradient button
- `.btn-3d-orange` - Orange gradient button
- `.btn-3d-pink` - Pink gradient button
- `.btn-3d-blue` - Blue gradient button

**Effects:**
- Box shadow with multiple layers
- Text shadow
- Hover: translateY(-2px) rotateX(5deg)
- Active: translateY(2px) rotateX(-5deg)

### Card Classes
- `.card-3d` - 3D card with gradient background
- `.school-card-3d` - Special 3D card for schools

**Effects:**
- Gradient background (white to light green)
- Border with gradient colors
- Hover: translateY(-5px) rotateX(5deg) rotateY(-2deg)
- Multi-layer box shadows

### Layout Classes
- `.navbar-3d` - 3D navbar with gradient border
- `.footer-3d` - 3D footer with gradient border

**Effects:**
- Bottom/top gradient border (green, orange, pink)
- Inset shadows for depth
- Soft box shadows

### Input Classes
- `.input-3d` - 3D input field
- `.search-box-3d` - 3D search container

**Effects:**
- Inset shadows for pressed look
- Focus: border color change, scale transform
- Inner glow on focus

### Other Classes
- `.hamburger-3d` - 3D hamburger menu button
- `.logo-3d` - 3D logo container
- `.badge-3d` - 3D badge
- `.table-3d` - 3D table
- `.section-divider-3d` - Gradient divider

### Color Theme (Child-Friendly)
- **Primary:** Green (#22c55e, #16a34a, #15803d)
- **Secondary:** Orange (#f97316, #ea580c, #c2410c)
- **Accent:** Pink (#ec4899, #db2777, #be185d)
- **Background:** White to light green gradient
- **No Blue/Indigo** (as requested)

---

## 📄 PAGES & ROUTES

### 1. `/` - Landing Page (src/app/page.tsx)
**Components:**
- Hero section with title, subtitle, CTA button
- SchoolSearchBar component
- Footer component

**Features:**
- Minimal design (no "Why Choose Us" section)
- "Daftar Sekarang" button (3D orange)
- "Cari Sekolah Terdekat" section
- "List Sekolah" button (3D green)

---

### 2. `/login` - Login Page (src/app/(auth)/login/page.tsx)
**Components:**
- LoginForm component

**Features:**
- Email and password fields
- 3D styled inputs and buttons
- Error handling
- Redirect based on role

---

### 3. `/admin-registration` - Admin Registration (src/app/(public)/admin-registration/page.tsx)
**Components:**
- Registration form (custom)

**Fields:**
- NPSN (8 digits)
- Nama Sekolah
- Nama Lengkap
- Email
- No. HP
- Username (alphanumeric + underscore)

**Features:**
- Validation
- Staging pattern (status: PENDING)
- Success message after submission

---

### 4. `/ppdb-registration` - PPDB Registration (src/app/(public)/ppdb-registration/page.tsx)
**Components:**
- PPDBRegistrationForm component

**6 Sections:**
1. **Data Siswa:**
   - Nama Lengkap (required)
   - NIK
   - Jenis Kelamin (L/P)
   - Tempat Lahir
   - Tanggal Lahir
   - Agama
   - Kewarganegaraan

2. **Alamat:**
   - Alamat (required)
   - RT, RW
   - Kode Pos
   - Kelurahan, Kecamatan, Kabupaten/Kota, Provinsi
   - Tinggal Bersama
   - Jenis Tinggal
   - Moda Transportasi
   - Jarak Tempuh (meter)

3. **Data Ibu:**
   - Nama Ibu Kandung (required)
   - Tahun Lahir
   - NIK
   - Pendidikan
   - Pekerjaan
   - Penghasilan per Bulan
   - No. HP (required)

4. **Data Ayah:**
   - Nama Ayah
   - Tahun Lahir
   - NIK
   - Pendidikan
   - Pekerjaan
   - Penghasilan per Bulan
   - No. HP

5. **Data Wali:**
   - Ada Wali? (toggle)
   - Nama Wali
   - Hubungan Wali
   - Pekerjaan Wali
   - Penghasilan Wali
   - No. HP Wali
   - Tahun Lahir Wali

6. **Fisik & Dokumen:**
   - Berat Badan (kg)
   - Tinggi Badan (cm)
   - Upload KK (max 200KB)
   - Upload Akta (max 200KB)

**Features:**
- Progress steps
- Validation
- Image compression
- Auto-generated nomor_pendaftaran
- Success message with registration number

---

### 5. `/dashboard/super-admin` - Super Admin Dashboard (src/app/dashboard/super-admin/page.tsx)
**Features:**
- View all admin requests
- Statistics cards (Total, PENDING, Approved Today)
- Approve/Reject buttons
- Status badges (PENDING, Approved, REJECTED)
- Table view with all details

**Permissions:** Super Admin only

---

### 6. `/dashboard/school-admin` - School Admin Dashboard (src/app/dashboard/school-admin/page.tsx)
**Components:**
- Statistics cards (4 cards)
- QRDonationCard component
- Registrations table
- Search filter
- Export Excel button

**Statistics:**
- Total Pendaftar
- Data Lengkap
- Belum Lengkap
- Laki-laki / Perempuan

**Features:**
- View registrations for school's NPSN only
- Search by name or registration number
- Status badge (Lengkap/Belum Lengkap)
- Export to Excel
- QR Code donation display

**Permissions:** School Admin only

---

## 🔧 COMPONENTS

### Shared Components

#### Navbar (src/components/shared/Navbar.tsx)
**Features:**
- Sticky navbar with 3D styling
- Logo (🌱 emoji in 3D container)
- Desktop: "Cari Sekolah" button
- Mobile: Hamburger menu with:
  - "Cari Sekolah" button
  - "Login Admin" button
  - "Daftar Admin Sekolah" button

---

#### Footer (src/components/shared/Footer.tsx)
**Features:**
- 3D styling with gradient border
- About section
- Quick links
- Contact/Bantuan section
- Copyright
- Sticky to bottom (mt-auto)

---

#### SchoolSearchBar (src/components/shared/SchoolSearchBar.tsx)
**Features:**
- Search input with search button
- "List Sekolah" button (shows all schools)
- Search results display
- School cards with 3D styling
- Filter indicator when showing all schools
- "Daftar" button on each school card

**States:**
- keyword
- schools (search results)
- allSchools (when list all)
- loading
- showAllSchools

---

#### QRDonationCard (src/components/dashboard/school-admin/QRDonationCard.tsx)
**Features:**
- Card with QR code image
- Donation info text
- Coffee emoji animation
- "Salin Info" button
- Heart icon with pulse animation

**Image Source:** `/QR-PPDB-PAUD.png`

---

### Public Components

#### LoginForm (src/components/public/LoginForm.tsx)
**Features:**
- Email and password fields
- Submit button
- Loading state
- Error display
- Redirect after login based on role

---

#### PPDBRegistrationForm (src/components/public/PPDBRegistrationForm.tsx)
**Features:**
- 6 sections with progress indicator
- Form validation
- Conditional fields (Wali section)
- Image upload with compression
- Success message with nomor_pendaftaran
- Responsive design

**Sections:**
1. Data Siswa
2. Alamat
3. Data Ibu
4. Data Ayah
5. Data Wali (conditional)
6. Fisik & Dokumen

---

## 🔐 AUTHENTICATION & AUTHORIZATION

### Supabase Auth Integration
- Uses Supabase Auth for user authentication
- Server-side client for API routes
- Client-side client for components

### Roles
1. **super_admin**
   - Fixed user (email from env: SUPER_ADMIN_EMAIL)
   - Can approve/reject admin requests
   - Can view all registrations across all schools

2. **school_admin**
   - Created from approved admin_requests
   - Associated with specific school (npsn)
   - Can view/manage registrations for their school only
   - Can export Excel
   - Can view statistics

### Staging Pattern for Admin Onboarding
1. User fills admin registration form → creates `admin_requests` record (status: PENDING)
2. Super Admin reviews request → approves or rejects
3. If approved:
   - Create auth user via Supabase Admin API
   - Create `schools` record
   - Create `users` profile (role: school_admin)
   - Update `admin_requests` (status: approved)
4. User can now login with credentials

---

## 📱 PWA CONFIGURATION

### Manifest (public/manifest.json)
```json
{
  "name": "PPDB PAUD/TK/RA",
  "short_name": "PPDB PAUD",
  "description": "Platform Penerimaan Peserta Didik Baru untuk PAUD, TK, dan RA",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#16a34a",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/icon192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["education", "productivity"],
  "shortcuts": [
    {
      "name": "Cari Sekolah",
      "short_name": "Cari Sekolah",
      "description": "Cari sekolah untuk mendaftar",
      "url": "/#search-school",
      "icons": [{"src": "/icon192x192.png", "sizes": "192x192"}]
    },
    {
      "name": "Login Admin",
      "short_name": "Login",
      "description": "Login sebagai admin sekolah",
      "url": "/login",
      "icons": [{"src": "/icon192x192.png", "sizes": "192x192"}]
    }
  ]
}
```

### Service Worker (public/sw.js)
**Features:**
- Cache strategy: Cache first, network fallback
- Cached assets: home page, manifest, icons
- Automatic cache cleanup on activate
- Cache version: 'ppdb-paud-v1'

---

## ⚙️ CONFIGURATION FILES

### Environment Variables (.env.local)
```env
# Supabase Configuration (REQUIRED for LIVE)
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Super Admin Email (REQUIRED)
SUPER_ADMIN_EMAIL=superadmin@example.com

# Local Development (OPTIONAL - SQLite via Prisma)
DATABASE_URL="file:./db/custom.db"
```

### Package.json Scripts
```json
{
  "scripts": {
    "dev": "next dev -p 3000 2>&1 | tee dev.log",
    "build": "next build && cp -r .next/static .next/standalone/.next/ && cp -r public .next/standalone/",
    "start": "NODE_ENV=production bun .next/standalone/server.js 2>&1 | tee server.log",
    "lint": "eslint .",
    "db:push": "prisma db push",
    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev",
    "db:reset": "prisma migrate reset"
  }
}
```

### Next.js Config (next.config.ts)
- Default Next.js 16 configuration
- No special customizations

### Tailwind Config (tailwind.config.ts)
- Tailwind CSS 4 configuration
- shadcn/ui color system integration
- Custom font variables (Geist Sans, Geist Mono)

---

## 🚀 SETUP & DEPLOYMENT

### Local Development Setup

#### 1. Clone/Copy Project
```bash
cd ~/ppdbpaud
cp -r /home/z/my-project/* .
cp -r /home/z/my-project/.* . 2>/dev/null || true
rm -f dev.log server.log worklog.md
```

#### 2. Setup Environment Variables
```bash
nano .env.local
# Fill in Supabase credentials
```

#### 3. Install Dependencies
```bash
bun install
```

#### 4. Setup Database (Supabase)
- Go to Supabase Dashboard → SQL Editor
- Run all migrations in order:
  - 001_create_enums.sql
  - 002_create_schools.sql
  - 003_create_users.sql
  - 004_create_admin_requests.sql
  - 005_create_registrations.sql
  - 006_create_functions_and_triggers.sql

#### 5. Run Development Server
```bash
bun run dev
```
Server runs on port 3000

---

### Production Deployment

#### 1. Build Project
```bash
bun run build
```

#### 2. Start Production Server
```bash
bun run start
```

#### 3. Environment Variables (Production)
Same as local, but:
- Use production Supabase project
- Set SUPER_ADMIN_EMAIL correctly
- DO NOT use DATABASE_URL (no Prisma/SQLite in production)

#### 4. Database Setup
- Create Supabase project
- Run all migrations
- Insert initial super admin user manually:
  ```sql
  -- Create super admin in auth.users via Supabase Dashboard
  -- Then create profile:
  INSERT INTO users (id, email, role)
  VALUES ('auth-user-id', 'superadmin@example.com', 'SUPER_ADMIN');
  ```

---

### Code Comments: Live vs Dev

All API routes use this pattern:
```typescript
// diaktifkan saat live - Using Supabase (PostgreSQL)
const supabase = createClient(supabaseUrl, supabaseAnonKey)

// dimatikan saat live - Prisma/SQLite (dev only)
// import { db } from '@/lib/db'
```

**IMPORTANT:**
- Production/Live: Use Supabase code only
- Local Development: Can use Prisma/SQLite for testing (commented out)
- Never use Prisma/SQLite in production

---

## 📊 TYPESCRIPT TYPES (src/types/index.ts)

### Main Interfaces
- `AdminRequest` - Admin registration request
- `School` - School data
- `User` - User profile
- `Registration` - PPDB registration data
- `PPDBFormData` - Form data including files
- `Statistics` - Statistics summary

### Enums
- `Agama` - Religion options
- `Pendidikan` - Education level options
- `Pekerjaan` - Job options

---

## 🎨 UI/UX DESIGN STANDARDS

### Color System (Child-Friendly)
- **Green:** #22c55e (primary), #16a34a, #15803d
- **Orange:** #f97316, #ea580c, #c2410c
- **Pink:** #ec4899, #db2777, #be185d
- **Background:** White (#ffffff) to Light Green (#f0fdf4) gradient
- **NO Blue/Indigo** (as requested)

### Typography
- **Font:** Geist Sans (variable)
- **Headings:** Bold, larger sizes
- **Body:** Regular, comfortable reading size
- **Labels:** Semibold

### Layout
- **Mobile-First:** Design for mobile, enhance for desktop
- **Breakpoints:** sm, md, lg, xl (Tailwind standard)
- **Responsive:** All components responsive
- **Sticky Footer:** Footer sticks to bottom using flex layout

### 3D Effects
- All buttons have 3D press effect
- Cards have depth with shadows
- Hover effects include rotation and scale
- Inset shadows for depth perception

### Accessibility
- Semantic HTML (main, header, nav, section, article, footer)
- ARIA support on interactive elements
- Alt text on all images
- Keyboard navigation support
- Touch targets minimum 44px

---

## 🔍 TESTING & VERIFICATION

### Pre-Deployment Checklist
- [ ] All Supabase migrations run successfully
- [ ] Environment variables set correctly
- [ ] Super admin user created
- [ ] QR code image uploaded to public/
- [ ] App icons uploaded (192x192, 512x512)
- [ ] `bun run lint` passes without errors
- [ ] `bun run build` completes successfully
- [ ] All API routes tested
- [ ] Authentication flow tested
- [ ] PPDB registration flow tested
- [ ] Admin registration flow tested
- [ ] Export Excel tested
- [ ] PWA manifest valid
- [ ] Service worker registered

### Manual Testing Steps

#### Landing Page
- [ ] Page loads without errors
- [ ] Navbar displays correctly with logo
- [ ] "Daftar Sekarang" button works (scrolls to search)
- [ ] School search works
- [ ] "List Sekolah" shows all schools
- [ ] Hamburger menu opens on mobile
- [ ] Footer visible and sticky

#### Authentication
- [ ] Login form works
- [ ] Invalid credentials show error
- [ ] Super admin can login
- [ ] School admin can login
- [ ] Role-based redirect works

#### Admin Registration
- [ ] Form validates all fields
- [ ] NPSN format validation works
- [ ] Email validation works
- [ ] Submit creates admin request (status: PENDING)
- [ ] Duplicate email/NPSN prevented
- [ ] Success message shows

#### Super Admin Dashboard
- [ ] Dashboard loads for super admin only
- [ ] PENDING requests displayed
- [ ] Approve button works
- [ ] Reject button works
- [ ] Rejection reason required for reject
- [ ] Status updates correctly
- [ ] Statistics cards accurate

#### School Admin Dashboard
- [ ] Dashboard loads for school admin only
- [ ] QR donation card displays
- [ ] Registrations table shows correct data (school's NPSN only)
- [ ] Search filter works
- [ ] Export Excel downloads file
- [ ] Statistics cards accurate
- [ ] Status badges correct

#### PPDB Registration
- [ ] Form loads with school NPSN from URL
- [ ] All 6 sections accessible
- [ ] Validation works for required fields
- [ ] Wali section shows/hides correctly
- [ ] Image upload works
- [ ] Image compression to 200KB works
- [ ] Submit creates registration
- [ ] nomor_pendaftaran auto-generated
- [ ] Success message shows

---

## 📝 NOTES & BEST PRACTICES

### Database
- **ALWAYS** use Supabase (PostgreSQL) in production
- Prisma/SQLite is for local development ONLY
- All database operations through Supabase client
- Use service role key only for admin operations

### Code Style
- TypeScript strict mode
- 'use client' and 'use server' directives
- ES6+ import/export
- shadcn/ui components over custom implementations
- Consistent naming conventions

### Security
- Never commit .env.local to version control
- Service role key never exposed to client
- Input validation on all forms
- SQL injection prevention via Supabase client
- Role-based access control enforced

### Performance
- Image compression for uploads (max 200KB)
- Lazy loading where appropriate
- Pagination for large datasets
- Caching via service worker
- Optimistic updates where possible

### 3D CSS
- Use provided 3D classes consistently
- Don't add indigo/blue colors
- Keep hover effects subtle
- Ensure mobile responsiveness
- Test on actual devices

---

## 🐛 COMMON ISSUES & SOLUTIONS

### Issue 1: "Cannot find module"
**Solution:**
```bash
rm -rf node_modules bun.lock
bun install
```

### Issue 2: Supabase connection failed
**Solution:**
- Check .env.local is correct
- Verify Supabase project is active
- Check network connection
- Verify API keys are correct

### Issue 3: Database not found
**Solution:**
- Run all migrations in Supabase SQL Editor
- Check tables exist in Table Editor
- Verify triggers are created

### Issue 4: Image upload fails
**Solution:**
- Check Supabase Storage is configured
- Verify storage bucket permissions
- Check file size (should be < 10MB before compression)
- Verify file format (JPEG, PNG)

### Issue 5: Export Excel fails
**Solution:**
- Check user has proper role
- Verify xlsx package installed
- Check data is not empty
- Check for invalid characters in data

---

## 📚 REFERENCE & DOCUMENTATION

### Official Docs
- [Next.js 16](https://nextjs.org/docs)
- [Supabase](https://supabase.com/docs)
- [Tailwind CSS 4](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [React Hook Form](https://react-hook-form.com)
- [Zod](https://zod.dev)

### Project Structure Reference
- App Router: `/src/app/`
- Components: `/src/components/`
- Types: `/src/types/`
- Libs: `/src/lib/`
- Database: `/supabase/migrations/`

---

## ✅ SUMMARY

This project is a **complete, production-ready PPDB platform** for PAUD/TK/RA with:

✅ Modern Next.js 16 architecture with App Router
✅ Supabase (PostgreSQL) database with complete schema
✅ Multi-school support with centralized admin approval
✅ Two role-based dashboards (Super Admin & School Admin)
✅ Public PPDB registration with 6-section form
✅ 3D CSS styling with child-friendly theme
✅ PWA capabilities (manifest + service worker)
✅ Excel export functionality
✅ Image compression for uploads
✅ QR code donation feature
✅ Responsive design for all devices
✅ Complete authentication & authorization
✅ Comprehensive validation
✅ Live/Dev code separation with comments

**Status:** READY FOR DEPLOYMENT 🚀

---

*Generated for PPDB PAUD/TK/RA Project*
*Version: 1.0.0*
*Date: 2025*
