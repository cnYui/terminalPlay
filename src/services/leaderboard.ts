import { supabase } from '../lib/supabase'
import type { Database } from '../types/database'

type LeaderboardEntry = Database['public']['Tables']['leaderboard']['Row']
type User = Database['public']['Tables']['users']['Row']

export interface LeaderboardData {
  rank: number
  id: string
  user_id: string
  username: string
  total_score: number
  challenges_completed: number
  current_streak: number
  updated_at: string
}

export interface UserStats {
  totalScore: number
  challengesCompleted: number
  currentStreak: number
  maxStreak: number
  rank: number
  totalUsers: number
}

class LeaderboardService {
  // 获取排行榜
  async getLeaderboard(limit: number = 50): Promise<{ leaderboard: LeaderboardData[]; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .limit(limit)

      if (error) {
        return { leaderboard: [], error: error.message }
      }

      return { leaderboard: data || [], error: null }
    } catch (error) {
      console.error('Error getting leaderboard:', error)
      return { leaderboard: [], error: '获取排行榜失败' }
    }
  }

  // 获取用户排名和统计
  async getUserStats(): Promise<{ stats: UserStats | null; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return { stats: null, error: '用户未登录' }
      }

      // 获取用户信息
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      if (userError || !userData) {
        return { stats: null, error: '获取用户信息失败' }
      }

      // 获取用户排名
      const { data: rankData, error: rankError } = await supabase
        .from('leaderboard')
        .select('rank')
        .eq('user_id', user.id)
        .single()

      // 获取总用户数
      const { count: totalUsers, error: countError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .gt('total_score', 0)

      const stats: UserStats = {
        totalScore: userData.total_score,
        challengesCompleted: userData.challenges_completed,
        currentStreak: userData.current_streak,
        maxStreak: userData.max_streak,
        rank: rankData?.rank || 0,
        totalUsers: totalUsers || 0
      }

      return { stats, error: null }
    } catch (error) {
      console.error('Error getting user stats:', error)
      return { stats: null, error: '获取用户统计失败' }
    }
  }

  // 获取用户在排行榜中的位置（包括前后几名）
  async getUserRankingContext(contextSize: number = 5): Promise<{ 
    context: LeaderboardData[]; 
    userRank: number; 
    error: string | null 
  }> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return { context: [], userRank: 0, error: '用户未登录' }
      }

      // 获取用户排名
      const { data: userRankData, error: rankError } = await supabase
        .from('leaderboard')
        .select('rank')
        .eq('user_id', user.id)
        .single()

      if (rankError || !userRankData) {
        return { context: [], userRank: 0, error: '获取用户排名失败' }
      }

      const userRank = userRankData.rank
      const startRank = Math.max(1, userRank - contextSize)
      const endRank = userRank + contextSize

      // 获取排名上下文
      const { data: contextData, error: contextError } = await supabase
        .from('leaderboard')
        .select('*')
        .gte('rank', startRank)
        .lte('rank', endRank)
        .order('rank', { ascending: true })

      if (contextError) {
        return { context: [], userRank, error: contextError.message }
      }

      return { context: contextData || [], userRank, error: null }
    } catch (error) {
      console.error('Error getting user ranking context:', error)
      return { context: [], userRank: 0, error: '获取排名上下文失败' }
    }
  }

  // 获取顶级用户（前N名）
  async getTopUsers(limit: number = 10): Promise<{ topUsers: LeaderboardData[]; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .limit(limit)

      if (error) {
        return { topUsers: [], error: error.message }
      }

      return { topUsers: data || [], error: null }
    } catch (error) {
      console.error('Error getting top users:', error)
      return { topUsers: [], error: '获取顶级用户失败' }
    }
  }

  // 搜索用户
  async searchUsers(query: string, limit: number = 20): Promise<{ users: User[]; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .or(`username.ilike.%${query}%,email.ilike.%${query}%`)
        .limit(limit)
        .order('total_score', { ascending: false })

      if (error) {
        return { users: [], error: error.message }
      }

      return { users: data || [], error: null }
    } catch (error) {
      console.error('Error searching users:', error)
      return { users: [], error: '搜索用户失败' }
    }
  }

  // 获取挑战完成统计
  async getChallengeStats(): Promise<{ 
    stats: { challengeId: string; completionCount: number; averageScore: number }[]; 
    error: string | null 
  }> {
    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select('challenge_id, best_score')
        .eq('status', 'completed')

      if (error) {
        return { stats: [], error: error.message }
      }

      // 统计每个挑战的完成情况
      const challengeStats = new Map<string, { count: number; totalScore: number }>()
      
      data?.forEach(progress => {
        const existing = challengeStats.get(progress.challenge_id) || { count: 0, totalScore: 0 }
        challengeStats.set(progress.challenge_id, {
          count: existing.count + 1,
          totalScore: existing.totalScore + progress.best_score
        })
      })

      const stats = Array.from(challengeStats.entries()).map(([challengeId, data]) => ({
        challengeId,
        completionCount: data.count,
        averageScore: Math.round(data.totalScore / data.count)
      }))

      return { stats, error: null }
    } catch (error) {
      console.error('Error getting challenge stats:', error)
      return { stats: [], error: '获取挑战统计失败' }
    }
  }

  // 实时订阅排行榜变化
  subscribeToLeaderboard(callback: (leaderboard: LeaderboardData[]) => void) {
    return supabase
      .channel('leaderboard-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'users'
        },
        async () => {
          // 当用户数据变化时，重新获取排行榜
          const { leaderboard } = await this.getLeaderboard()
          callback(leaderboard)
        }
      )
      .subscribe()
  }
}

export const leaderboardService = new LeaderboardService()