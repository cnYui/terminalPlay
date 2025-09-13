// 挑战难度等级
export enum ChallengeDifficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard'
}

// 编程语言类型
export enum ProgrammingLanguage {
  JAVASCRIPT = 'javascript',
  PYTHON = 'python',
  JAVA = 'java',
  CPP = 'cpp',
  TYPESCRIPT = 'typescript'
}

// 测试用例接口
export interface TestCase {
  id: string;
  input: any;
  expectedOutput: any;
  description?: string;
  isHidden?: boolean; // 是否为隐藏测试用例
}

// 挑战题目接口
export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: ChallengeDifficulty;
  tags: string[];
  timeLimit: number; // 时间限制（秒）
  memoryLimit: number; // 内存限制（MB）
  supportedLanguages: ProgrammingLanguage[];
  testCases: TestCase[];
  starterCode: Record<ProgrammingLanguage, string>; // 各语言的初始代码
  solution?: Record<ProgrammingLanguage, string>; // 参考解答
  hints?: string[]; // 提示信息
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

// 用户提交记录
export interface Submission {
  id: string;
  challengeId: string;
  userId: string;
  code: string;
  language: ProgrammingLanguage;
  status: 'pending' | 'running' | 'accepted' | 'wrong_answer' | 'time_limit_exceeded' | 'memory_limit_exceeded' | 'runtime_error' | 'compile_error';
  score: number;
  executionTime: number;
  memoryUsage: number;
  testResults: {
    testCaseId: string;
    passed: boolean;
    actualOutput?: any;
    error?: string;
  }[];
  submittedAt: Date;
}

// 用户统计信息
export interface UserStats {
  userId: string;
  totalSubmissions: number;
  acceptedSubmissions: number;
  totalScore: number;
  rank: number;
  solvedChallenges: string[];
  favoriteLanguage: ProgrammingLanguage;
  averageExecutionTime: number;
  lastActiveAt: Date;
}

// 排行榜条目
export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  totalScore: number;
  solvedCount: number;
  averageTime: number;
  lastSubmissionAt: Date;
}