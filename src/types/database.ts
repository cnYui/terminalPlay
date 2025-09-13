export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          username: string
          avatar_url?: string
          created_at: string
          updated_at: string
          total_score: number
          challenges_completed: number
          current_streak: number
          max_streak: number
        }
        Insert: {
          id?: string
          email: string
          username: string
          avatar_url?: string
          created_at?: string
          updated_at?: string
          total_score?: number
          challenges_completed?: number
          current_streak?: number
          max_streak?: number
        }
        Update: {
          id?: string
          email?: string
          username?: string
          avatar_url?: string
          created_at?: string
          updated_at?: string
          total_score?: number
          challenges_completed?: number
          current_streak?: number
          max_streak?: number
        }
      }
      submissions: {
        Row: {
          id: string
          user_id: string
          challenge_id: string
          code: string
          language: string
          status: 'pending' | 'accepted' | 'rejected' | 'error'
          score: number
          execution_time: number
          memory_usage: number
          test_results: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          challenge_id: string
          code: string
          language: string
          status?: 'pending' | 'accepted' | 'rejected' | 'error'
          score?: number
          execution_time?: number
          memory_usage?: number
          test_results?: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          challenge_id?: string
          code?: string
          language?: string
          status?: 'pending' | 'accepted' | 'rejected' | 'error'
          score?: number
          execution_time?: number
          memory_usage?: number
          test_results?: any
          created_at?: string
          updated_at?: string
        }
      }
      leaderboard: {
        Row: {
          id: string
          user_id: string
          username: string
          total_score: number
          challenges_completed: number
          current_streak: number
          rank: number
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          username: string
          total_score?: number
          challenges_completed?: number
          current_streak?: number
          rank?: number
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          username?: string
          total_score?: number
          challenges_completed?: number
          current_streak?: number
          rank?: number
          updated_at?: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          challenge_id: string
          status: 'not_started' | 'in_progress' | 'completed'
          best_score: number
          attempts: number
          first_completed_at?: string
          last_attempt_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          challenge_id: string
          status?: 'not_started' | 'in_progress' | 'completed'
          best_score?: number
          attempts?: number
          first_completed_at?: string
          last_attempt_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          challenge_id?: string
          status?: 'not_started' | 'in_progress' | 'completed'
          best_score?: number
          attempts?: number
          first_completed_at?: string
          last_attempt_at?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}