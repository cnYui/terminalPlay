import { supabase } from '../lib/supabase'
import type { Database } from '../types/database'

type Submission = Database['public']['Tables']['submissions']['Row']
type SubmissionInsert = Database['public']['Tables']['submissions']['Insert']
type UserProgress = Database['public']['Tables']['user_progress']['Row']
type UserProgressInsert = Database['public']['Tables']['user_progress']['Insert']

export interface SubmissionData {
  challengeId: string
  code: string
  language: string
}

export interface TestResult {
  input: any
  expected: any
  actual: any
  passed: boolean
  executionTime: number
  memoryUsage: number
}

export interface SubmissionResult {
  id: string
  status: 'pending' | 'accepted' | 'rejected' | 'error'
  score: number
  executionTime: number
  memoryUsage: number
  testResults: TestResult[]
  message: string
}

class SubmissionsService {
  // 提交解决方案
  async submitSolution(submissionData: SubmissionData): Promise<{ result: SubmissionResult | null; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return { result: null, error: '用户未登录' }
      }

      // 创建提交记录
      const submission: SubmissionInsert = {
        user_id: user.id,
        challenge_id: submissionData.challengeId,
        code: submissionData.code,
        language: submissionData.language,
        status: 'pending'
      }

      const { data: submissionRecord, error: submissionError } = await supabase
        .from('submissions')
        .insert(submission)
        .select()
        .single()

      if (submissionError) {
        return { result: null, error: submissionError.message }
      }

      // 模拟代码执行和测试
      const testResult = await this.executeCode(submissionData)
      
      // 更新提交记录
      const { error: updateError } = await supabase
        .from('submissions')
        .update({
          status: testResult.status,
          score: testResult.score,
          execution_time: testResult.executionTime,
          memory_usage: testResult.memoryUsage,
          test_results: testResult.testResults
        })
        .eq('id', submissionRecord.id)

      if (updateError) {
        console.error('Error updating submission:', updateError)
      }

      // 更新用户进度
      await this.updateUserProgress(user.id, submissionData.challengeId, testResult)

      return {
        result: {
          id: submissionRecord.id,
          status: testResult.status,
          score: testResult.score,
          executionTime: testResult.executionTime,
          memoryUsage: testResult.memoryUsage,
          testResults: testResult.testResults,
          message: testResult.message
        },
        error: null
      }
    } catch (error) {
      console.error('Error submitting solution:', error)
      return { result: null, error: '提交失败，请稍后重试' }
    }
  }

  // 模拟代码执行（实际项目中应该调用代码执行服务）
  private async executeCode(submissionData: SubmissionData): Promise<{
    status: 'accepted' | 'rejected' | 'error'
    score: number
    executionTime: number
    memoryUsage: number
    testResults: TestResult[]
    message: string
  }> {
    // 模拟测试结果
    const mockTestResults: TestResult[] = [
      {
        input: [2, 7, 11, 15],
        expected: [0, 1],
        actual: [0, 1],
        passed: true,
        executionTime: 12,
        memoryUsage: 1024
      },
      {
        input: [3, 2, 4],
        expected: [1, 2],
        actual: [1, 2],
        passed: true,
        executionTime: 8,
        memoryUsage: 1024
      }
    ]

    const passedTests = mockTestResults.filter(test => test.passed).length
    const totalTests = mockTestResults.length
    const score = Math.round((passedTests / totalTests) * 100)
    
    return {
      status: passedTests === totalTests ? 'accepted' : 'rejected',
      score,
      executionTime: Math.max(...mockTestResults.map(t => t.executionTime)),
      memoryUsage: Math.max(...mockTestResults.map(t => t.memoryUsage)),
      testResults: mockTestResults,
      message: passedTests === totalTests ? '所有测试通过！' : `通过 ${passedTests}/${totalTests} 个测试`
    }
  }

  // 更新用户进度
  private async updateUserProgress(userId: string, challengeId: string, testResult: any) {
    try {
      // 获取现有进度
      const { data: existingProgress } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('challenge_id', challengeId)
        .single()

      const isCompleted = testResult.status === 'accepted'
      const newScore = testResult.score

      if (existingProgress) {
        // 更新现有进度
        const updates: any = {
          attempts: existingProgress.attempts + 1,
          last_attempt_at: new Date().toISOString()
        }

        if (newScore > existingProgress.best_score) {
          updates.best_score = newScore
        }

        if (isCompleted && existingProgress.status !== 'completed') {
          updates.status = 'completed'
          updates.first_completed_at = new Date().toISOString()
          
          // 更新用户统计
          await this.updateUserStats(userId, newScore, true)
        } else if (isCompleted && newScore > existingProgress.best_score) {
          // 已完成但分数更高
          await this.updateUserStats(userId, newScore - existingProgress.best_score, false)
        }

        await supabase
          .from('user_progress')
          .update(updates)
          .eq('id', existingProgress.id)
      } else {
        // 创建新进度记录
        const newProgress: UserProgressInsert = {
          user_id: userId,
          challenge_id: challengeId,
          status: isCompleted ? 'completed' : 'in_progress',
          best_score: newScore,
          attempts: 1,
          first_completed_at: isCompleted ? new Date().toISOString() : undefined,
          last_attempt_at: new Date().toISOString()
        }

        await supabase
          .from('user_progress')
          .insert(newProgress)

        if (isCompleted) {
          await this.updateUserStats(userId, newScore, true)
        }
      }
    } catch (error) {
      console.error('Error updating user progress:', error)
    }
  }

  // 更新用户统计
  private async updateUserStats(userId: string, scoreIncrease: number, isNewCompletion: boolean) {
    try {
      const { data: user } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (!user) return

      const updates: any = {
        total_score: user.total_score + scoreIncrease
      }

      if (isNewCompletion) {
        updates.challenges_completed = user.challenges_completed + 1
        updates.current_streak = user.current_streak + 1
        updates.max_streak = Math.max(user.max_streak, updates.current_streak)
      }

      await supabase
        .from('users')
        .update(updates)
        .eq('id', userId)
    } catch (error) {
      console.error('Error updating user stats:', error)
    }
  }

  // 获取用户提交历史
  async getUserSubmissions(challengeId?: string): Promise<{ submissions: Submission[]; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return { submissions: [], error: '用户未登录' }
      }

      let query = supabase
        .from('submissions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (challengeId) {
        query = query.eq('challenge_id', challengeId)
      }

      const { data, error } = await query

      if (error) {
        return { submissions: [], error: error.message }
      }

      return { submissions: data || [], error: null }
    } catch (error) {
      console.error('Error getting user submissions:', error)
      return { submissions: [], error: '获取提交历史失败' }
    }
  }

  // 获取用户进度
  async getUserProgress(): Promise<{ progress: UserProgress[]; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return { progress: [], error: '用户未登录' }
      }

      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id)
        .order('last_attempt_at', { ascending: false })

      if (error) {
        return { progress: [], error: error.message }
      }

      return { progress: data || [], error: null }
    } catch (error) {
      console.error('Error getting user progress:', error)
      return { progress: [], error: '获取用户进度失败' }
    }
  }
}

export const submissionsService = new SubmissionsService()