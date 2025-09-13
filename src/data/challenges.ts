import { Challenge, ChallengeDifficulty, ProgrammingLanguage, TestCase } from '../types/challenge';

// 示例挑战数据
export const sampleChallenges: Challenge[] = [
  {
    id: '1',
    title: '两数之和',
    description: `给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。

你可以假设每种输入只会对应一个答案。但是，数组中同一个元素在答案里不能重复出现。

你可以按任意顺序返回答案。`,
    difficulty: ChallengeDifficulty.EASY,
    tags: ['数组', '哈希表'],
    timeLimit: 30,
    memoryLimit: 128,
    supportedLanguages: [ProgrammingLanguage.JAVASCRIPT, ProgrammingLanguage.PYTHON, ProgrammingLanguage.TYPESCRIPT],
    testCases: [
      {
        id: 'test1',
        input: { nums: [2, 7, 11, 15], target: 9 },
        expectedOutput: [0, 1],
        description: '基础测试用例'
      },
      {
        id: 'test2',
        input: { nums: [3, 2, 4], target: 6 },
        expectedOutput: [1, 2],
        description: '不同位置的数字'
      },
      {
        id: 'test3',
        input: { nums: [3, 3], target: 6 },
        expectedOutput: [0, 1],
        description: '相同数字'
      }
    ],
    starterCode: {
      [ProgrammingLanguage.JAVASCRIPT]: `function twoSum(nums, target) {
    // 在这里编写你的解决方案
    
}`,
      [ProgrammingLanguage.PYTHON]: `def two_sum(nums, target):
    # 在这里编写你的解决方案
    pass`,
      [ProgrammingLanguage.TYPESCRIPT]: `function twoSum(nums: number[], target: number): number[] {
    // 在这里编写你的解决方案
    
}`,
      [ProgrammingLanguage.JAVA]: '',
      [ProgrammingLanguage.CPP]: ''
    },
    solution: {
      [ProgrammingLanguage.JAVASCRIPT]: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
}`,
      [ProgrammingLanguage.PYTHON]: `def two_sum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`,
      [ProgrammingLanguage.TYPESCRIPT]: `function twoSum(nums: number[], target: number): number[] {
    const map = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement)!, i];
        }
        map.set(nums[i], i);
    }
    return [];
}`,
      [ProgrammingLanguage.JAVA]: '',
      [ProgrammingLanguage.CPP]: ''
    },
    hints: [
      '可以使用哈希表来存储已经遍历过的数字和它们的索引',
      '对于每个数字，计算目标值与当前数字的差值',
      '检查这个差值是否已经在哈希表中存在'
    ],
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: '因为 nums[0] + nums[1] == 9，所以返回 [0, 1]。'
      }
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    title: '反转链表',
    description: `给你单链表的头节点 head，请你反转链表，并返回反转后的链表。`,
    difficulty: ChallengeDifficulty.MEDIUM,
    tags: ['链表', '递归'],
    timeLimit: 45,
    memoryLimit: 128,
    supportedLanguages: [ProgrammingLanguage.JAVASCRIPT, ProgrammingLanguage.PYTHON, ProgrammingLanguage.TYPESCRIPT],
    testCases: [
      {
        id: 'test1',
        input: { head: [1, 2, 3, 4, 5] },
        expectedOutput: [5, 4, 3, 2, 1],
        description: '基础链表反转'
      },
      {
        id: 'test2',
        input: { head: [1, 2] },
        expectedOutput: [2, 1],
        description: '两个节点的链表'
      },
      {
        id: 'test3',
        input: { head: [] },
        expectedOutput: [],
        description: '空链表'
      }
    ],
    starterCode: {
      [ProgrammingLanguage.JAVASCRIPT]: `// 链表节点定义
class ListNode {
    constructor(val, next) {
        this.val = (val===undefined ? 0 : val);
        this.next = (next===undefined ? null : next);
    }
}

function reverseList(head) {
    // 在这里编写你的解决方案
    
}`,
      [ProgrammingLanguage.PYTHON]: `# 链表节点定义
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    # 在这里编写你的解决方案
    pass`,
      [ProgrammingLanguage.TYPESCRIPT]: `// 链表节点定义
class ListNode {
    val: number;
    next: ListNode | null;
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val===undefined ? 0 : val);
        this.next = (next===undefined ? null : next);
    }
}

function reverseList(head: ListNode | null): ListNode | null {
    // 在这里编写你的解决方案
    
}`,
      [ProgrammingLanguage.JAVA]: '',
      [ProgrammingLanguage.CPP]: ''
    },
    hints: [
      '可以使用迭代方法，维护三个指针：prev、current、next',
      '也可以使用递归方法，先递归到链表末尾，然后在回溯时反转指针',
      '注意处理边界情况：空链表和只有一个节点的链表'
    ],
    examples: [
      {
        input: 'head = [1,2,3,4,5]',
        output: '[5,4,3,2,1]',
        explanation: '反转链表'
      }
    ],
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02')
  },
  {
    id: '3',
    title: '最长公共子序列',
    description: `给定两个字符串 text1 和 text2，返回这两个字符串的最长公共子序列的长度。如果不存在公共子序列，返回 0。

一个字符串的子序列是指这样一个新的字符串：它是由原字符串在不改变字符的相对顺序的情况下删除某些字符（也可以不删除任何字符）后组成的新字符串。`,
    difficulty: ChallengeDifficulty.HARD,
    tags: ['动态规划', '字符串'],
    timeLimit: 60,
    memoryLimit: 256,
    supportedLanguages: [ProgrammingLanguage.JAVASCRIPT, ProgrammingLanguage.PYTHON, ProgrammingLanguage.TYPESCRIPT],
    testCases: [
      {
        id: 'test1',
        input: { text1: 'abcde', text2: 'ace' },
        expectedOutput: 3,
        description: '基础测试用例'
      },
      {
        id: 'test2',
        input: { text1: 'abc', text2: 'abc' },
        expectedOutput: 3,
        description: '完全相同的字符串'
      },
      {
        id: 'test3',
        input: { text1: 'abc', text2: 'def' },
        expectedOutput: 0,
        description: '没有公共子序列'
      }
    ],
    starterCode: {
      [ProgrammingLanguage.JAVASCRIPT]: `function longestCommonSubsequence(text1, text2) {
    // 在这里编写你的解决方案
    
}`,
      [ProgrammingLanguage.PYTHON]: `def longest_common_subsequence(text1, text2):
    # 在这里编写你的解决方案
    pass`,
      [ProgrammingLanguage.TYPESCRIPT]: `function longestCommonSubsequence(text1: string, text2: string): number {
    // 在这里编写你的解决方案
    
}`,
      [ProgrammingLanguage.JAVA]: '',
      [ProgrammingLanguage.CPP]: ''
    },
    hints: [
      '这是一个经典的动态规划问题',
      '可以创建一个二维数组 dp，其中 dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度',
      '状态转移方程：如果 text1[i-1] == text2[j-1]，则 dp[i][j] = dp[i-1][j-1] + 1；否则 dp[i][j] = max(dp[i-1][j], dp[i][j-1])'
    ],
    examples: [
      {
        input: 'text1 = "abcde", text2 = "ace"',
        output: '3',
        explanation: '最长公共子序列是 "ace"，它的长度为 3。'
      }
    ],
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03')
  }
];

// 挑战管理器类
export class ChallengeManager {
  private challenges: Map<string, Challenge> = new Map();

  constructor() {
    // 初始化示例数据
    sampleChallenges.forEach(challenge => {
      this.challenges.set(challenge.id, challenge);
    });
  }

  // 获取所有挑战
  getAllChallenges(): Challenge[] {
    return Array.from(this.challenges.values());
  }

  // 根据ID获取挑战
  getChallengeById(id: string): Challenge | undefined {
    return this.challenges.get(id);
  }

  // 根据难度筛选挑战
  getChallengesByDifficulty(difficulty: ChallengeDifficulty): Challenge[] {
    return this.getAllChallenges().filter(challenge => challenge.difficulty === difficulty);
  }

  // 根据标签筛选挑战
  getChallengesByTag(tag: string): Challenge[] {
    return this.getAllChallenges().filter(challenge => challenge.tags.includes(tag));
  }

  // 搜索挑战
  searchChallenges(query: string): Challenge[] {
    const lowerQuery = query.toLowerCase();
    return this.getAllChallenges().filter(challenge => 
      challenge.title.toLowerCase().includes(lowerQuery) ||
      challenge.description.toLowerCase().includes(lowerQuery) ||
      challenge.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  // 添加新挑战
  addChallenge(challenge: Challenge): void {
    this.challenges.set(challenge.id, challenge);
  }

  // 更新挑战
  updateChallenge(id: string, updates: Partial<Challenge>): boolean {
    const challenge = this.challenges.get(id);
    if (!challenge) return false;
    
    const updatedChallenge = { ...challenge, ...updates, updatedAt: new Date() };
    this.challenges.set(id, updatedChallenge);
    return true;
  }

  // 删除挑战
  deleteChallenge(id: string): boolean {
    return this.challenges.delete(id);
  }

  // 获取挑战统计信息
  getStats() {
    const challenges = this.getAllChallenges();
    return {
      total: challenges.length,
      easy: challenges.filter(c => c.difficulty === ChallengeDifficulty.EASY).length,
      medium: challenges.filter(c => c.difficulty === ChallengeDifficulty.MEDIUM).length,
      hard: challenges.filter(c => c.difficulty === ChallengeDifficulty.HARD).length,
      tags: [...new Set(challenges.flatMap(c => c.tags))]
    };
  }
}

// 导出单例实例
export const challengeManager = new ChallengeManager();