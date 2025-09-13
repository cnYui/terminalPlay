# 环境配置说明

## Conda 环境

本项目使用 conda 环境管理 Python 依赖。

### 激活环境
```bash
conda activate terminalplay
```

### 停用环境
```bash
conda deactivate
```

### 重新创建环境
如果需要重新创建环境：
```bash
conda env remove -n terminalplay
conda create -n terminalplay python=3.11 -y
conda activate terminalplay
pip install -r requirements.txt
```

## 前端环境

前端使用 Node.js 和 pnpm 管理依赖。

### 安装依赖
```bash
pnpm install
```

### 启动开发服务器
```bash
pnpm dev
```

### 构建项目
```bash
pnpm build
```

## 已安装的主要依赖

### Python 后端
- FastAPI: Web 框架
- uvicorn: ASGI 服务器
- google-generativeai: Gemini API 客户端
- supabase: 数据库客户端
- python-dotenv: 环境变量管理
- requests: HTTP 客户端

### 前端
- React + TypeScript: 前端框架
- @xterm/xterm: 终端模拟器
- monaco-editor: 代码编辑器
- zustand: 状态管理
- react-router-dom: 路由管理
- axios: HTTP 客户端
- prismjs: 代码高亮
- tailwindcss: CSS 框架

## 开发流程

1. 激活 conda 环境：`conda activate terminalplay`
2. 启动前端开发服务器：`pnpm dev`
3. 如需后端开发，在 conda 环境中运行 Python 服务