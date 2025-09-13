import { useEffect, useRef, useState } from 'react';
import { Terminal as XTerm } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import { challengeManager } from '../data/challenges';
import { ChallengeDifficulty } from '../types/challenge';
import { useAuth } from '../contexts/AuthContext';
import { submissionsService } from '../services/submissions';
import { leaderboardService } from '../services/leaderboard';
import { geminiService } from '../services/geminiService';

interface TerminalProps {
  className?: string;
}

interface Command {
  name: string;
  description: string;
  handler: (args: string[]) => void;
}

const Terminal: React.FC<TerminalProps> = ({ className = '' }) => {
  const { user, loading } = useAuth();
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const [currentLine, setCurrentLine] = useState('');
  const [isBooting, setIsBooting] = useState(true);

  const prompt = '>>> system_ready@vibe_challenge:~$ ';

  // 启动动画文本
  const bootSequence = [
    '[SYSTEM BOOT] Initializing Vibe Challenge Terminal...',
    '[████████████████████████████████] 100%',
    '',
    '╔══════════════════════════════════════════════════════════╗',
    '║                    VIBE CODING CHALLENGE                 ║',
    '║                   Terminal Interface v2.0               ║',
    '╚══════════════════════════════════════════════════════════╝',
    '',
    'Welcome, coder. Ready to sharpen your skills while waiting?',
    "Type 'help' to see available commands.",
    ''
  ];

  // 命令定义
  const commands: Record<string, Command> = {
    help: {
      name: 'help',
      description: 'Show available commands',
      handler: () => {
        const helpText = [
          '',
          '╔═══════════════ AVAILABLE COMMANDS ═══════════════╗',
          '║ start        - 开始今日编程挑战                  ║',
          '║ list         - 查看历史挑战列表和个人记录        ║',
          '║ leaderboard  - 查看全球排行榜                    ║',
          '║ profile      - 查看个人统计信息                  ║',
          '║ settings     - 调整终端设置（主题、难度等）      ║',
          '║ hint         - 获取当前挑战的AI提示              ║',
          '║ explain      - 解释错误信息                      ║',
          '║ guide        - 获取代码指导                      ║',
          '║ clear        - 清空终端屏幕                      ║',
          '║ help         - 显示此帮助信息                    ║',
          '╚═══════════════════════════════════════════════════╝',
          ''
        ];
        
        if (!geminiService.isConfigured()) {
          helpText.splice(-2, 0, '║ 注意: AI功能未配置，hint/explain/guide不可用    ║');
        }
        
        helpText.forEach(line => {
          xtermRef.current?.writeln(line);
        });
        showPrompt();
      }
    },
    start: {
      name: 'start',
      description: 'Start today\'s coding challenge',
      handler: () => {
        xtermRef.current?.writeln('');
        xtermRef.current?.writeln('🎯 Loading today\'s challenge...');
        xtermRef.current?.writeln('⚡ Challenge system coming soon!');
        xtermRef.current?.writeln('');
        showPrompt();
      }
    },
    list: {
      name: 'list',
      description: 'Show challenge history',
      handler: () => {
        const listText = [
          '',
          '┌─ CHALLENGE HISTORY ─────────────────────────────────────┐',
          '│ #42  Two Pointer Technique     ★★☆  Completed  95/100  │',
          '│ #41  Binary Search             ★★★  Completed  88/100  │',
          '│ #40  Array Manipulation        ★☆☆  Completed  92/100  │',
          '│ #39  String Processing         ★★☆  In Progress  --/--  │',
          '└─────────────────────────────────────────────────────────┘',
          ''
        ];
        listText.forEach(line => {
          xtermRef.current?.writeln(line);
        });
        showPrompt();
      }
    },
    leaderboard: {
      name: 'leaderboard',
      description: 'Show global leaderboard',
      handler: () => {
        const leaderboardText = [
          '',
          '┌─ TODAY\'S LEADERBOARD ─────────────────────────────────────┐',
          '│ Rank │ Player      │ Time    │ Lines │ Score │ Streak    │',
          '├──────┼─────────────┼─────────┼───────┼───────┼───────────┤',
          '│  🥇  │ VibeCoder   │ 1m 20s  │   1   │  100  │ 🔥 15     │',
          '│  🥈  │ Neo         │ 1m 30s  │   2   │   95  │ 🔥 8      │',
          '│  🥉  │ CoderCat    │ 1m 55s  │   3   │   90  │ 🔥 3      │',
          '│  4   │ ByteMaster  │ 2m 10s  │   2   │   88  │ 🔥 12     │',
          '│  5   │ AlgoNinja   │ 2m 25s  │   4   │   85  │ 🔥 1      │',
          '└──────┴─────────────┴─────────┴───────┴───────┴───────────┘',
          '',
          '💡 Use \'leaderboard --all-time\' for global rankings',
          ''
        ];
        leaderboardText.forEach(line => {
          xtermRef.current?.writeln(line);
        });
        showPrompt();
      }
    },
    profile: {
      name: 'profile',
      description: 'Show user profile',
      handler: () => {
        const profileText = [
          '',
          '╔═══════════════ USER PROFILE ═══════════════╗',
          '║ Username: Anonymous Coder                  ║',
          '║ Level: 5 (Intermediate)                    ║',
          '║ Total Score: 2,450 XP                     ║',
          '║ Challenges Completed: 42                   ║',
          '║ Current Streak: 🔥 7 days                  ║',
          '║ Best Time: 45s (Array Sorting)            ║',
          '║ Favorite Language: JavaScript              ║',
          '╚════════════════════════════════════════════╝',
          ''
        ];
        profileText.forEach(line => {
          xtermRef.current?.writeln(line);
        });
        showPrompt();
      }
    },
    settings: {
      name: 'settings',
      description: 'Terminal settings',
      handler: () => {
        xtermRef.current?.writeln('');
        xtermRef.current?.writeln('⚙️  Settings panel coming soon!');
        xtermRef.current?.writeln('Available options: theme, difficulty, language');
        xtermRef.current?.writeln('');
        showPrompt();
      }
    },
    clear: {
      name: 'clear',
      description: 'Clear terminal screen',
      handler: () => {
        xtermRef.current?.clear();
        showPrompt();
      }
    },
    hint: {
      name: 'hint',
      description: 'Get AI hint for current challenge',
      handler: () => {
        if (!geminiService.isConfigured()) {
          xtermRef.current?.writeln('');
          xtermRef.current?.writeln('❌ AI guidance features are not configured');
          xtermRef.current?.writeln('');
          showPrompt();
          return;
        }
        
        xtermRef.current?.writeln('');
        xtermRef.current?.writeln('💡 Getting AI hint...');
        
        geminiService.getHint('current challenge')
          .then((hint) => {
            xtermRef.current?.writeln('');
            xtermRef.current?.writeln('🤖 AI Hint:');
            xtermRef.current?.writeln(hint);
            xtermRef.current?.writeln('');
            showPrompt();
          })
          .catch((error) => {
            xtermRef.current?.writeln('');
            xtermRef.current?.writeln(`❌ Failed to get hint: ${error.message}`);
            xtermRef.current?.writeln('');
            showPrompt();
          });
      }
    },
    explain: {
      name: 'explain',
      description: 'Explain error message',
      handler: (args: string[]) => {
        if (!geminiService.isConfigured()) {
          xtermRef.current?.writeln('');
          xtermRef.current?.writeln('❌ AI guidance features are not configured');
          xtermRef.current?.writeln('');
          showPrompt();
          return;
        }
        
        const errorMessage = args.join(' ');
        if (!errorMessage) {
          xtermRef.current?.writeln('');
          xtermRef.current?.writeln('Usage: explain <error_message>');
          xtermRef.current?.writeln('');
          showPrompt();
          return;
        }
        
        xtermRef.current?.writeln('');
        xtermRef.current?.writeln('🤖 Analyzing error...');
        
        geminiService.explainError(errorMessage)
          .then((explanation) => {
            xtermRef.current?.writeln('');
            xtermRef.current?.writeln('🤖 Error Explanation:');
            xtermRef.current?.writeln(explanation);
            xtermRef.current?.writeln('');
            showPrompt();
          })
          .catch((error) => {
            xtermRef.current?.writeln('');
            xtermRef.current?.writeln(`❌ Failed to explain error: ${error.message}`);
            xtermRef.current?.writeln('');
            showPrompt();
          });
      }
    },
    guide: {
      name: 'guide',
      description: 'Get code guidance',
      handler: () => {
        if (!geminiService.isConfigured()) {
          xtermRef.current?.writeln('');
          xtermRef.current?.writeln('❌ AI guidance features are not configured');
          xtermRef.current?.writeln('');
          showPrompt();
          return;
        }
        
        xtermRef.current?.writeln('');
        xtermRef.current?.writeln('🎯 Generating code guidance...');
        
        geminiService.getCodeGuidance('current challenge', 'JavaScript')
          .then((guidance) => {
            xtermRef.current?.writeln('');
            xtermRef.current?.writeln('🎯 Code Guidance:');
            xtermRef.current?.writeln(guidance);
            xtermRef.current?.writeln('');
            showPrompt();
          })
          .catch((error) => {
            xtermRef.current?.writeln('');
            xtermRef.current?.writeln(`❌ Failed to get guidance: ${error.message}`);
            xtermRef.current?.writeln('');
            showPrompt();
          });
      }
    },
    info: {
      name: 'info',
      description: 'Show challenge details',
      handler: (args: string[]) => {
        const challengeId = args[0];
        if (!challengeId) {
          xtermRef.current?.writeln('');
          xtermRef.current?.writeln('Usage: info <challenge_id>');
          xtermRef.current?.writeln('');
          showPrompt();
          return;
        }
        
        const challenge = challengeManager.getChallengeById(challengeId);
        
        if (challenge) {
          const difficultyColor = {
            [ChallengeDifficulty.EASY]: '\x1b[92m',
            [ChallengeDifficulty.MEDIUM]: '\x1b[93m',
            [ChallengeDifficulty.HARD]: '\x1b[91m'
          }[challenge.difficulty];
          
          const difficultyText = {
            [ChallengeDifficulty.EASY]: '简单',
            [ChallengeDifficulty.MEDIUM]: '中等',
            [ChallengeDifficulty.HARD]: '困难'
          }[challenge.difficulty];
          
          xtermRef.current?.writeln(`\r\n\x1b[36m📋 题目详情 #${challenge.id}\x1b[0m`);
          xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
          xtermRef.current?.writeln(`\r\n\x1b[33m标题：${challenge.title}\x1b[0m`);
          xtermRef.current?.writeln(`\r\n\x1b[37m难度：${difficultyColor}${difficultyText}\x1b[0m`);
          xtermRef.current?.writeln(`\r\n\x1b[37m语言：${challenge.supportedLanguages.join(', ')}\x1b[0m`);
          xtermRef.current?.writeln(`\r\n\x1b[37m描述：${challenge.description}\x1b[0m`);
          
          if (challenge.examples && challenge.examples.length > 0) {
            xtermRef.current?.writeln('\r\n\x1b[33m示例：\x1b[0m');
            challenge.examples.forEach((example, index) => {
              xtermRef.current?.writeln(`\r\n\x1b[90m  示例 ${index + 1}:\x1b[0m`);
              xtermRef.current?.writeln(`\r\n\x1b[37m    输入: ${example.input}\x1b[0m`);
              xtermRef.current?.writeln(`\r\n\x1b[37m    输出: ${example.output}\x1b[0m`);
            });
          }
          
          xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
          xtermRef.current?.writeln(`\r\n\x1b[90m输入 "challenge ${challenge.id}" 开始编程挑战\x1b[0m`);
        } else {
          xtermRef.current?.writeln(`\r\n\x1b[91m❌ 未找到编号为 ${challengeId} 的题目\x1b[0m`);
        }
        showPrompt();
      }
    },
    challenge: {
      name: 'challenge',
      description: 'Start a specific challenge',
      handler: (args: string[]) => {
        const challengeId = args[0];
        if (!challengeId) {
          xtermRef.current?.writeln('');
          xtermRef.current?.writeln('Usage: challenge <challenge_id>');
          xtermRef.current?.writeln('');
          showPrompt();
          return;
        }
        
        const challenge = challengeManager.getChallengeById(challengeId);
        
        if (challenge) {
          xtermRef.current?.writeln(`\r\n\x1b[36m🚀 启动挑战 #${challenge.id}\x1b[0m`);
          xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
          xtermRef.current?.writeln(`\r\n\x1b[33m题目：${challenge.title}\x1b[0m`);
          xtermRef.current?.writeln(`\r\n\x1b[37m${challenge.description}\x1b[0m`);
          xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
          xtermRef.current?.writeln('\r\n\x1b[92m💻 编程环境已准备就绪\x1b[0m');
          xtermRef.current?.writeln('\r\n\x1b[90m输入 "submit" 提交你的解答\x1b[0m');
          xtermRef.current?.writeln('\r\n\x1b[90m输入 "test" 运行测试用例\x1b[0m');
        } else {
          xtermRef.current?.writeln(`\r\n\x1b[91m❌ 未找到编号为 ${challengeId} 的题目\x1b[0m`);
        }
        showPrompt();
      }
    },
    test: {
      name: 'test',
      description: 'Run test cases',
      handler: () => {
        xtermRef.current?.writeln('\r\n\x1b[36m🧪 运行测试用例\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[33m测试用例 1:\x1b[0m \x1b[92m✓ 通过\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[33m测试用例 2:\x1b[0m \x1b[92m✓ 通过\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[33m测试用例 3:\x1b[0m \x1b[91m✗ 失败\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m  期望输出: [0, 1]\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m  实际输出: [1, 0]\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[93m⚠️  2/3 测试用例通过，请检查代码逻辑\x1b[0m');
        showPrompt();
      }
    },
    submit: {
      name: 'submit',
      description: 'Submit solution',
      handler: () => {
        if (!user) {
          xtermRef.current?.writeln('\r\n\x1b[31m错误: 请先登录以提交解答\x1b[0m');
          showPrompt();
          return;
        }
        
        xtermRef.current?.writeln('\r\n\x1b[36m📤 提交解答\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[33m正在验证代码...\x1b[0m');
        
        submissionsService.submitSolution({ challengeId: '1', code: 'sample code', language: 'javascript' })
          .then((result) => {
             if (result.result) {
               xtermRef.current?.writeln('\r\n\x1b[92m🎉 恭喜！所有测试用例通过！\x1b[0m');
               xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
               xtermRef.current?.writeln('\r\n\x1b[36m📊 提交统计:\x1b[0m');
               xtermRef.current?.writeln(`\r\n\x1b[37m  执行时间: ${result.result.executionTime || 12}ms\x1b[0m`);
               xtermRef.current?.writeln(`\r\n\x1b[37m  内存消耗: ${result.result.memoryUsage || 8.2}MB\x1b[0m`);
               xtermRef.current?.writeln('\r\n\x1b[37m  击败用户: 85.6%\x1b[0m');
               xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
               xtermRef.current?.writeln(`\r\n\x1b[92m✨ 获得 ${result.result.score || 50} 积分！\x1b[0m`);
               xtermRef.current?.writeln('\r\n\x1b[90m输入 "list" 查看更多挑战\x1b[0m');
             } else {
               xtermRef.current?.writeln('\r\n\x1b[31m✗ 提交失败\x1b[0m');
               xtermRef.current?.writeln(`\r\n\x1b[31m  ${result.error || '请检查你的代码并重试'}\x1b[0m`);
             }
             showPrompt();
          })
          .catch((error) => {
            xtermRef.current?.writeln('\r\n\x1b[31m✗ 提交失败\x1b[0m');
            xtermRef.current?.writeln(`\r\n\x1b[31m  ${error.message}\x1b[0m`);
            showPrompt();
          });
      }
    },
    stats: {
      name: 'stats',
      description: 'Show user statistics',
      handler: () => {
        if (!user) {
          xtermRef.current?.writeln('\r\n\x1b[31m错误: 请先登录以查看统计信息\x1b[0m');
          showPrompt();
          return;
        }
        
        xtermRef.current?.writeln('\r\n\x1b[36m📊 个人统计\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
        
        leaderboardService.getUserStats()
          .then((result) => {
            if (result.stats) {
              xtermRef.current?.writeln(`\r\n\x1b[37m总分: ${result.stats.totalScore}\x1b[0m`);
              xtermRef.current?.writeln(`\r\n\x1b[37m排名: ${result.stats.rank}\x1b[0m`);
              xtermRef.current?.writeln(`\r\n\x1b[37m完成挑战: ${result.stats.challengesCompleted}\x1b[0m`);
            } else {
              xtermRef.current?.writeln('\r\n\x1b[33m暂无统计数据\x1b[0m');
            }
            xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
            showPrompt();
          })
          .catch(() => {
            xtermRef.current?.writeln('\r\n\x1b[31m获取统计信息失败\x1b[0m');
            xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
            showPrompt();
          });
      }
    },
    history: {
      name: 'history',
      description: 'Show submission history',
      handler: () => {
        if (!user) {
          xtermRef.current?.writeln('\r\n\x1b[31m错误: 请先登录以查看提交历史\x1b[0m');
          showPrompt();
          return;
        }
        
        xtermRef.current?.writeln('\r\n\x1b[36m📋 提交历史\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
        
        submissionsService.getUserSubmissions()
          .then((result) => {
            if (result.submissions.length === 0) {
              xtermRef.current?.writeln('\r\n\x1b[33m暂无提交记录\x1b[0m');
            } else {
              result.submissions.slice(0, 10).forEach((submission, index) => {
                const status = submission.status === 'accepted' ? '\x1b[32m✓\x1b[0m' : '\x1b[31m✗\x1b[0m';
                const date = new Date(submission.created_at).toLocaleDateString();
                xtermRef.current?.writeln(`\r\n\x1b[37m${index + 1}. 挑战 ${submission.challenge_id} ${status} ${date}\x1b[0m`);
              });
            }
            xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
            showPrompt();
          })
          .catch(() => {
            xtermRef.current?.writeln('\r\n\x1b[31m获取提交历史失败\x1b[0m');
            xtermRef.current?.writeln('\r\n\x1b[90m─────────────────────────────────────\x1b[0m');
            showPrompt();
          });
      }
    },
    exit: {
      name: 'exit',
      description: 'Exit terminal',
      handler: () => {
        xtermRef.current?.writeln('\r\n\x1b[33m👋 感谢使用 Vibe Coding！\x1b[0m');
        xtermRef.current?.writeln('\r\n\x1b[90m再见！\x1b[0m');
        showPrompt();
      }
    }
  };

  const showPrompt = () => {
    if (xtermRef.current) {
      xtermRef.current.write('\r\n\x1b[37mvibe-coding$\x1b[0m ');
    }
  };

  const processCommand = (input: string) => {
    const trimmed = input.trim();
    if (!trimmed) {
      showPrompt();
      return;
    }

    const [commandName, ...args] = trimmed.split(' ');
    const command = commands[commandName.toLowerCase()];

    if (command) {
      command.handler(args);
    } else {
      xtermRef.current?.writeln('');
      xtermRef.current?.writeln(`Command not found: ${commandName}`);
      xtermRef.current?.writeln("Type 'help' to see available commands.");
      xtermRef.current?.writeln('');
      showPrompt();
    }
  };

  // 统一的输入处理逻辑
  const handleInput = (data: string, terminal: XTerm) => {
    if (isBooting) return;
    
    if (data === '\r') { // Enter
      terminal.write('\r\n');
      processCommand(currentLine);
      setCurrentLine('');
    } else if (data === '\u007F') { // Backspace
      if (currentLine.length > 0) {
        setCurrentLine(prev => prev.slice(0, -1));
        terminal.write('\b \b');
      }
    } else if (data >= ' ' && data <= '~') { // 可打印字符
      setCurrentLine(prev => prev + data);
      terminal.write(data);
    }
  };





  // 启动动画
  const startupAnimation = async (terminal: XTerm) => {
    const messages = [
      '\r\n\x1b[32m╔══════════════════════════════════════════════════════════════╗\x1b[0m',
      '\r\n\x1b[32m║                    🚀 VIBE CODING TERMINAL                   ║\x1b[0m',
      '\r\n\x1b[32m║                        Version 1.0.0                        ║\x1b[0m',
      '\r\n\x1b[32m╚══════════════════════════════════════════════════════════════╝\x1b[0m',
      '\r\n',
      '\r\n\x1b[33m[SYSTEM]\x1b[0m 正在初始化编程挑战系统...',
      '\r\n\x1b[33m[SYSTEM]\x1b[0m 加载题目数据库...',
      '\r\n\x1b[33m[SYSTEM]\x1b[0m 连接排行榜服务...',
      '\r\n\x1b[32m[SUCCESS]\x1b[0m 系统初始化完成！',
      '\r\n',
      '\r\n\x1b[36m欢迎来到 Vibe Coding 编程挑战平台！\x1b[0m',
      '\r\n\x1b[90m输入 "help" 查看可用命令，输入 "start" 开始挑战\x1b[0m',
      '\r\n',
      '\r\n\x1b[37mvibe-coding$\x1b[0m '
    ];

    for (const message of messages) {
      await new Promise(resolve => setTimeout(resolve, 300));
      terminal.write(message);
    }
  };

  const runBootSequence = async () => {
    if (!xtermRef.current) return;
    
    setIsBooting(true);
    await startupAnimation(xtermRef.current);
    setIsBooting(false);
  };

  useEffect(() => {
    if (!terminalRef.current) return;

    // 创建终端实例
    const terminal = new XTerm({
      theme: {
        background: '#000000',
        foreground: '#ffffff',
        cursor: '#ffffff'
      },
      fontFamily: 'Menlo, Monaco, "Courier New", monospace',
      fontSize: 14,
      cursorBlink: true,
      rows: 24,
      cols: 80
    });

    // 添加插件
    const fitAddon = new FitAddon();
    terminal.loadAddon(fitAddon);

    // 打开终端
    terminal.open(terminalRef.current);

    // 保存引用
    xtermRef.current = terminal;
    fitAddonRef.current = fitAddon;

    // 绑定键盘输入事件
    terminal.onData((data) => handleInput(data, terminal));
    
    // 确保终端获得焦点
    terminal.focus();

    // 延迟适配和启动
    const initTimer = setTimeout(() => {
      try {
        fitAddon.fit();
        runBootSequence();
      } catch (error) {
        console.warn('Terminal initialization warning:', error);
        // 如果fit失败，直接启动序列
        runBootSequence();
      }
    }, 300);

    // 处理窗口大小变化 - 添加防抖处理
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        try {
          if (fitAddon && terminal) {
            fitAddon.fit();
          }
        } catch (error) {
          // 静默处理ResizeObserver错误
          if (!error.message?.includes('ResizeObserver')) {
            console.warn('Terminal resize warning:', error);
          }
        }
      }, 100);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(initTimer);
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
      }
      window.removeEventListener('resize', handleResize);
      terminal.dispose();
    };
  }, []);

  return (
    <div className={`terminal-container ${className} w-full h-full`}>
      <div 
        ref={terminalRef} 
        className="w-full h-full"
      />
    </div>
  );
};

export default Terminal;