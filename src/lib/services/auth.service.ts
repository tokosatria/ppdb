/**
 * Authentication Service
 * Business logic for authentication operations
 */

import { createClient } from '@/lib/supabase/server'

export interface AuthResult {
  success: boolean
  user?: any
  role?: string
  npsn?: string
  error?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

/**
 * Login user with email and password
 */
export async function login(credentials: LoginCredentials): Promise<AuthResult> {
  try {
    const supabase = await createClient()

    // Sign in with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    })

    if (authError) {
      return {
        success: false,
        error: 'Email atau password salah'
      }
    }

    // Get user role from users table
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('role, npsn')
      .eq('id', authData.user.id)
      .single()

    if (userError || !userData) {
      return {
        success: false,
        error: 'User tidak ditemukan'
      }
    }

    // Check super admin from environment
    const superAdminEmail = process.env.SUPER_ADMIN_EMAIL
    if (userData.role === 'SUPER_ADMIN' && credentials.email !== superAdminEmail) {
      return {
        success: false,
        error: 'Akses ditolak'
      }
    }

    return {
      success: true,
      user: authData.user,
      role: userData.role,
      npsn: userData.npsn,
    }
  } catch (error) {
    console.error('Login error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat login'
    }
  }
}

/**
 * Logout user
 */
export async function logout(): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error('Logout error:', error)
      return {
        success: false,
        error: 'Gagal logout'
      }
    }

    return {
      success: true
    }
  } catch (error) {
    console.error('Logout error:', error)
    return {
      success: false,
      error: 'Terjadi kesalahan saat logout'
    }
  }
}

/**
 * Get current user session
 */
export async function getCurrentUser() {
  try {
    const supabase = await createClient()
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error) {
      console.error('Get user error:', error)
      return null
    }

    return user
  } catch (error) {
    console.error('Get current user error:', error)
    return null
  }
}
