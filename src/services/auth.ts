import { supabase } from '../lib/supabase'
import type { User, Session } from '@supabase/supabase-js'

export interface AuthUser {
  id: string
  email: string
  username: string
  avatar_url?: string
  total_score: number
  challenges_completed: number
  current_streak: number
  max_streak: number
}

export interface SignUpData {
  email: string
  password: string
  username: string
}

export interface SignInData {
  email: string
  password: string
}

class AuthService {
  // 获取当前用户
  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return null

      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      if (!profile) return null

      return {
        id: profile.id,
        email: profile.email,
        username: profile.username,
        avatar_url: profile.avatar_url,
        total_score: profile.total_score,
        challenges_completed: profile.challenges_completed,
        current_streak: profile.current_streak,
        max_streak: profile.max_streak
      }
    } catch (error) {
      console.error('Error getting current user:', error)
      return null
    }
  }

  // 注册用户
  async signUp({ email, password, username }: SignUpData): Promise<{ user: User | null; error: string | null }> {
    try {
      // 检查用户名是否已存在
      const { data: existingUser } = await supabase
        .from('users')
        .select('username')
        .eq('username', username)
        .single()

      if (existingUser) {
        return { user: null, error: '用户名已存在' }
      }

      // 注册用户
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username
          }
        }
      })

      if (error) {
        return { user: null, error: error.message }
      }

      // 创建用户资料
      if (data.user) {
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: data.user.id,
            email: data.user.email!,
            username
          })

        if (profileError) {
          console.error('Error creating user profile:', profileError)
        }
      }

      return { user: data.user, error: null }
    } catch (error) {
      console.error('Error signing up:', error)
      return { user: null, error: '注册失败，请稍后重试' }
    }
  }

  // 登录用户
  async signIn({ email, password }: SignInData): Promise<{ user: User | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        return { user: null, error: error.message }
      }

      return { user: data.user, error: null }
    } catch (error) {
      console.error('Error signing in:', error)
      return { user: null, error: '登录失败，请稍后重试' }
    }
  }

  // 登出用户
  async signOut(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        return { error: error.message }
      }
      return { error: null }
    } catch (error) {
      console.error('Error signing out:', error)
      return { error: '登出失败，请稍后重试' }
    }
  }

  // 监听认证状态变化
  onAuthStateChange(callback: (user: AuthUser | null) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const authUser = await this.getCurrentUser()
        callback(authUser)
      } else {
        callback(null)
      }
    })
  }

  // 更新用户资料
  async updateProfile(updates: Partial<AuthUser>): Promise<{ error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return { error: '用户未登录' }
      }

      const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', user.id)

      if (error) {
        return { error: error.message }
      }

      return { error: null }
    } catch (error) {
      console.error('Error updating profile:', error)
      return { error: '更新资料失败，请稍后重试' }
    }
  }

  // 重置密码
  async resetPassword(email: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email)
      if (error) {
        return { error: error.message }
      }
      return { error: null }
    } catch (error) {
      console.error('Error resetting password:', error)
      return { error: '重置密码失败，请稍后重试' }
    }
  }
}

export const authService = new AuthService()