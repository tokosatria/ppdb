import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

// ============================================
// MIGRATION NOTES
// ============================================
// For production/live deployment:
// 1. Use Supabase migrations in supabase/migrations/ folder
// 2. All API routes use Supabase client (@supabase/supabase-js)
// 3. Database: PostgreSQL via Supabase (NOT SQLite via Prisma)
// 4. Tables: schools, users, admin_requests, registrations
//
// For local development:
// 1. Can use Prisma with SQLite for testing
// 2. Remember to switch to Supabase before deploying to production
// 3. Comment out Prisma code and uncomment Supabase code in API routes
