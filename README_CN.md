# GitAI 🤖

> **让 Git 提交更智能，而不是更费力**

[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com/rad1229208927/gita)
[![License](https://img.shields.io/badge/license-MIT-green)](https://github.com/rad1229208927/gita/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/rad1229208927/gita)](https://github.com/rad1229208927/gita)

---

## 📖 目录

- [简介](#-简介)
- [功能特性](#-功能特性)
- [快速开始](#-快速开始)
- [使用示例](#-使用示例)
- [配置选项](#-配置选项)
- [最佳实践](#-最佳实践)
- [常见问题](#-常见问题)
- [贡献](#-贡献)

---

## 🎯 简介

GitAI 是一个 AI 驱动的 Git 助手，能够自动分析你的代码变更，生成专业的提交信息、PR 描述和变更日志。

### 解决什么问题？

```
❌ 传统方式：
   - 想 commit message 花 10 分钟
   - 写 PR 描述花 30 分钟
   - 更新 changelog 花 1 小时
   
✅ 使用 GitAI：
   - git add .
   - gita commit  ← 3 秒搞定！
   - 继续 coding
```

### 工作原理

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  git diff   │ ──→ │  AI 分析     │ ──→ │ 提交信息    │
│  代码变更   │     │  理解语义    │     │  专业规范   │
└─────────────┘     └──────────────┘     └─────────────┘
```

---

## ✨ 功能特性

### 📝 AI Commit 消息生成

自动分析 git diff，生成符合规范的提交信息。

```bash
$ gita commit

📝 Generated commit message:
feat(auth): 实现用户登录功能

- 添加登录表单组件
- 实现 JWT 认证
- 添加输入验证

✅ Committed successfully!
```

### 🔀 PR 描述生成

分析分支差异，生成完整的 PR 描述。

```bash
$ gita pr --base main

🔀 Generated PR Description:

# 实现用户认证系统

## 变更内容
- 用户登录/注册功能
- JWT Token 认证
- 密码加密存储

## 测试
- 单元测试覆盖率 95%
- 集成测试通过

✅ Saved to pr-description.md
```

### 📋 Changelog 自动生成

从提交历史生成格式化的变更日志。

```bash
$ gita changelog --from v1.0.0

📋 Generated Changelog:

## v1.1.0 (2026-03-23)

### Features
- 添加用户认证系统
- 实现密码重置功能

### Bug Fixes
- 修复登录页面样式问题
- 修复会话超时 bug
```

### 🎮 交互模式

菜单式交互界面，新手友好。

```bash
$ gita interactive

🤖 GitAI 交互模式

请选择操作:
❯ 📝 生成提交消息
  🔀 生成 PR 描述
  📋 生成变更日志
  ❌ 退出
```

---

## 🚀 快速开始

### 1️⃣ 安装

```bash
# 克隆项目
git clone https://github.com/rad1229208927/gita.git
cd gita

# 安装依赖
npm install

# 构建
npm run build

# 全局安装（推荐）
npm link
```

### 2️⃣ 配置 API Key

**方式一：环境变量（推荐）**

```bash
# Linux/Mac
export OPENAI_API_KEY=sk-your-key-here

# Windows (PowerShell)
$env:OPENAI_API_KEY="sk-your-key-here"

# 添加到 ~/.bashrc 或 ~/.zshrc 永久生效
echo 'export OPENAI_API_KEY=sk-...' >> ~/.bashrc
```

**方式二：配置文件**

```bash
# 创建配置目录
mkdir -p ~/.gita

# 创建配置文件
cat > ~/.gita/config.json << EOF
{
  "aiApiKey": "sk-your-key-here",
  "language": "zh",
  "conventionalCommits": true
}
EOF
```

**获取 API Key**: [OpenAI Platform](https://platform.openai.com/api-keys)

### 3️⃣ 第一次使用

```bash
# 查看帮助
gita --help

# staged changes 生成 commit
git add .
gita commit

# 查看版本
gita --version
```

---

## 📖 使用示例

### 日常开发流程

```bash
# 1. 开发功能
vim src/user/login.ts

# 2. 添加并提交
git add src/user/login.ts
gita commit --interactive  # 交互式审查

# 3. 继续开发
git add .
gita commit --language zh  # 中文提交信息

# 4. 推送
git push origin feature/login
```

### 准备 Pull Request

```bash
# 1. 完成功能开发
git checkout -b feature/user-auth

# 2. 生成 PR 描述
gita pr --base main --output pr.md

# 3. 复制内容到 GitHub
cat pr.md | pbcopy  # Mac
cat pr.md | clip    # Windows

# 4. 在 GitHub 创建 PR，粘贴描述
```

### 发布新版本

```bash
# 1. 生成变更日志
gita changelog --from v1.0.0 --output CHANGELOG.md

# 2. 审查并提交
vim CHANGELOG.md
git add CHANGELOG.md
gita commit -m "docs: 更新 v1.1.0 变更日志"

# 3. 创建标签
git tag v1.1.0
git push origin v1.1.0
```

### 团队协作

```bash
# 统一使用 Conventional Commits
gita commit --conventional

# 输出示例：
# feat: 添加新功能
# fix: 修复 bug
# docs: 更新文档
# style: 代码格式化
# refactor: 重构代码
# test: 添加测试
# chore: 日常维护
```

---

## ⚙️ 配置选项

### 配置文件位置

`~/.gita/config.json`

### 可用选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `aiModel` | string | `gpt-3.5-turbo` | AI 模型 |
| `language` | string | `en` | 输出语言 |
| `conventionalCommits` | boolean | `true` | 使用规范提交 |
| `editor` | string | `vim` | 默认编辑器 |
| `autoStage` | boolean | `false` | 自动 stage |

### 示例配置

```json
{
  "aiModel": "gpt-4",
  "language": "zh",
  "conventionalCommits": true,
  "editor": "code --wait"
}
```

### 命令行配置

```bash
# 查看配置
gita config list

# 设置模型
gita config set aiModel gpt-4

# 设置语言
gita config set language zh

# 重置配置
gita config reset
```

---

## 💡 最佳实践

### ✅ 推荐做法

```bash
# 小步提交
git add src/feature1.ts
gita commit

git add src/feature2.ts
gita commit

# 使用交互模式审查
gita commit --interactive

# 使用规范格式
gita commit --conventional
```

### ❌ 不推荐做法

```bash
# 一次性提交太多
git add .
gita commit  # 生成的消息不够精准

# 不审查直接使用
gita commit  # 应该用 --interactive
```

---

## ❓ 常见问题

### Q: 没有 staged changes 怎么办？

```bash
# 使用 --all 包含所有更改
gita commit --all

# 或者先 stage
git add .
gita commit
```

### Q: 生成的消息不满意？

```bash
# 使用交互模式编辑
gita commit --interactive

# 或者使用更好的模型
gita commit --model gpt-4
```

### Q: 支持中文吗？

```bash
# 完全支持！
gita commit --language zh

# 或在配置中设置
gita config set language zh
```

### Q: 可以在 CI 中使用吗？

```yaml
# GitHub Actions 示例
- name: Generate Commit Message
  run: gita commit --dry-run
  env:
    OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
```

### Q: API 费用贵吗？

| 模型 | 每次调用 | 推荐场景 |
|------|----------|----------|
| `gpt-3.5-turbo` | ~$0.002 | 日常使用 |
| `gpt-4` | ~$0.03 | 重要提交 |

---

## 🤖 支持的 AI 模型

| 模型 | 提供商 | 特点 | 成本 |
|------|--------|------|------|
| `gpt-3.5-turbo` | OpenAI | 快速经济 | $ |
| `gpt-4` | OpenAI | 最强大 | $$$ |
| `claude-3-sonnet` | Anthropic | 代码理解好 | $$ |
| `claude-3-opus` | Anthropic | 最佳质量 | $$$$ |
| `gemini-pro` | Google | 谷歌模型 | $$ |

---

## 🙏 致谢

使用以下优秀开源项目：

- [Commander.js](https://github.com/tj/commander.js) - CLI 框架
- [Chalk](https://github.com/chalk/chalk) - 终端颜色
- [Ora](https://github.com/sindresorhus/ora) - 加载动画
- [OpenAI](https://openai.com/) - AI 能力

---

## 📬 问题与贡献

- 报告 Bug: [GitHub Issues](https://github.com/rad1229208927/gita/issues)
- 功能建议: [Discussions](https://github.com/rad1229208927/gita/discussions)
- 贡献代码: 请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE)

---

## 🔗 相关链接

- [GitHub 仓库](https://github.com/rad1229208927/gita)
- [使用指南](USAGE.md)
- [OpenAI API](https://platform.openai.com)
- [Conventional Commits](https://www.conventionalcommits.org)

---

<div align="center">

**Made with 🦞 by OpenClaw**

如果这个项目对你有帮助，请给一个 ⭐ Star！

</div>
