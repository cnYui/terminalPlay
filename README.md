# TerminalPlay - 编程挑战终端平台

一个基于终端界面的编程挑战平台，提供沉浸式的编程练习体验。

## 🚀 功能特性

- **终端界面**：仿真终端环境，提供真实的命令行体验
- **编程挑战**：多种难度的算法题目，适合不同水平的开发者
- **实时测试**：即时运行测试用例，快速验证代码正确性
- **排行榜系统**：全球排名，激发竞争动力
- **AI助手**：集成Gemini AI，提供智能提示和错误解释
- **用户系统**：完整的注册登录和个人统计功能

## 🛠️ 技术栈

- **前端**：React 18 + TypeScript + Vite
- **UI框架**：Tailwind CSS
- **终端组件**：xterm.js
- **数据库**：Supabase (PostgreSQL)
- **认证**：Supabase Auth
- **AI服务**：Google Gemini API
- **代码编辑器**：Monaco Editor

## 📦 安装与运行

### 环境要求

- Node.js >= 18
- pnpm (推荐) 或 npm

### 快速开始

1. **克隆项目**
   ```bash
   git clone https://github.com/cnYui/terminalPlay.git
   cd terminalPlay
   ```

2. **安装依赖**
   ```bash
   pnpm install
   # 或
   npm install
   ```

3. **环境配置**
   ```bash
   cp .env.example .env
   ```
   
   编辑 `.env` 文件，配置以下环境变量：
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```

4. **数据库设置**
   
   在Supabase项目中运行 `supabase/migrations/` 目录下的SQL文件来创建数据库表结构。

5. **启动开发服务器**
   ```bash
   pnpm dev
   # 或
   npm run dev
   ```

   访问 http://localhost:5173 开始使用。

## 🎮 使用指南

### 基本命令

在终端界面中，你可以使用以下命令：

- `help` - 显示所有可用命令
- `start` - 开始编程挑战
- `list` - 查看题目列表
- `info <编号>` - 查看题目详情
- `challenge <编号>` - 开始特定挑战
- `test` - 运行测试用例
- `submit` - 提交解答
- `leaderboard` - 查看排行榜
- `profile` - 查看个人资料
- `history` - 查看提交历史
- `stats` - 查看个人统计
- `hint` - 获取AI提示
- `explain <错误>` - 解释错误信息
- `guide` - 获取代码指导
- `clear` - 清屏
- `exit` - 退出系统

### AI功能

配置Gemini API密钥后，可以使用以下AI辅助功能：
- **智能提示**：当遇到困难时，使用 `hint` 命令获取解题思路
- **错误解释**：使用 `explain <错误信息>` 来理解编译或运行时错误
- **代码指导**：使用 `guide` 命令获取代码优化建议

## 📁 项目结构

```
terminalPlay/
├── src/
│   ├── components/          # React组件
│   │   ├── Terminal.tsx     # 终端组件
│   │   ├── CodeEditor.tsx   # 代码编辑器
│   │   └── ...
│   ├── services/            # 服务层
│   │   ├── auth.ts          # 认证服务
│   │   ├── submissions.ts   # 提交服务
│   │   ├── leaderboard.ts   # 排行榜服务
│   │   └── geminiService.ts # AI服务
│   ├── data/                # 数据文件
│   │   └── challenges.ts    # 挑战题目数据
│   ├── types/               # TypeScript类型定义
│   └── ...
├── supabase/
│   └── migrations/          # 数据库迁移文件
└── ...
```

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [xterm.js](https://xtermjs.org/) - 强大的终端组件
- [Supabase](https://supabase.com/) - 开源的Firebase替代方案
- [Google Gemini](https://ai.google.dev/) - AI能力支持
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - VS Code同款编辑器

## 📞 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 [Issue](https://github.com/cnYui/terminalPlay/issues)
- 发送邮件到：[your-email@example.com]

---

⭐ 如果这个项目对你有帮助，请给个Star支持一下！
