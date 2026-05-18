import { createClient as createSupabaseClient } from '@supabase/supabase-js'

// Use SERVICE_ROLE_KEY for admin operations (bypasses RLS)
// This should NEVER be exposed to the client!
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

if (!supabaseServiceRoleKey) {
  console.warn('WARNING: SUPABASE_SERVICE_ROLE_KEY is not set in environment variables')
}

export const supabaseAdmin = createSupabaseClient(
  supabaseUrl,
  supabaseServiceRoleKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

export const createAdminClient = () => supabaseAdmin
