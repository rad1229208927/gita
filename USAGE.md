# GitAI 使用指南

> 快速上手 AI 驱动的 Git 助手

---

## 🚀 5 分钟快速开始

### 步骤 1: 安装

```bash
# 克隆项目
git clone https://github.com/rad1229208927/gita.git
cd gita

# 安装依赖
npm install

# 构建
npm run build

# 全局安装（可选）
npm link
```

### 步骤 2: 配置 API Key

```bash
# 方式 1: 环境变量（推荐）
export OPENAI_API_KEY=sk-your-key-here

# 方式 2: 配置文件
echo '{"aiApiKey": "sk-your-key-here"}' > ~/.gita/config.json
```

获取 API Key: https://platform.openai.com/api-keys

### 步骤 3: 第一次使用

```bash
#  staged changes 生成 commit message
git add .
gita commit

# 查看帮助
gita --help
```

---

## 📖 详细用法

### Commit 消息生成

```bash
# 基础用法
gita commit

# 包含未 staged 的更改
gita commit --all

# 使用中文
gita commit --language zh

# Conventional Commits 格式
gita commit --conventional

# 交互式编辑
gita commit --interactive

# 仅显示，不提交
gita commit --dry-run

# 指定 AI 模型
gita commit --model gpt-4
```

### PR 描述生成

```bash
# 对比 main 分支
gita pr

# 对比指定分支
gita pr --base develop

# 保存到文件
gita pr --output pr-description.md

# 复制到剪贴板
gita pr --copy
```

### Changelog 生成

```bash
# 从上一个 tag 开始
gita changelog --from v1.0.0

# 指定范围
gita changelog --from v1.0.0 --to v1.1.0

# 保存到文件
gita changelog --output CHANGELOG.md
```

### 交互模式

```bash
# 启动交互式界面
gita interactive
# 或
gita i
```

---

## 💡 最佳实践

### 1. 小步提交

```bash
# 好的做法
git add src/auth/login.ts
gita commit  # 生成针对登录功能的 message

# 不好的做法
git add .
gita commit  # 太多更改，message 不够精准
```

### 2. 审查生成的消息

```bash
# 总是使用 --interactive 或 --dry-run
gita commit --interactive

# 审查后确认提交
```

### 3. 使用 Conventional Commits

```bash
# 团队统一格式
gita commit --conventional

# 输出示例：
# feat(auth): add login functionality
# fix(api): resolve timeout issue
# docs: update README
```

### 4. 批量处理

```bash
# 多个 commit 连续生成
git add feature1.ts
gita commit --dry-run  # 审查
gita commit            # 确认

git add feature2.ts
gita commit
```

---

## ⚙️ 配置选项

### 配置文件位置

`~/.gita/config.json`

### 可用选项

```json
{
  "aiModel": "gpt-3.5-turbo",
  "language": "zh",
  "conventionalCommits": true,
  "editor": "vim",
  "autoStage": false
}
```

### 命令行设置

```bash
# 查看当前配置
gita config list

# 设置默认模型
gita config set aiModel gpt-4

# 设置默认语言
gita config set language zh

# 重置配置
gita config reset
```

---

## 🤖 AI 模型选择

| 模型 | 适用场景 | 成本 |
|------|----------|------|
| `gpt-3.5-turbo` | 日常使用 | $ |
| `gpt-4` | 重要提交 | $$$ |
| `claude-3-sonnet` | 代码理解 | $$ |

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

### Q: 支持其他 AI 服务吗？

目前支持 OpenAI，其他服务即将推出。

### Q: 可以在 CI 中使用吗？

可以！在 CI 环境中设置 API Key 即可。

```yaml
# GitHub Actions 示例
- name: Generate Commit Message
  run: gita commit --dry-run
  env:
    OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
```

---

## 🎯 示例工作流

### 日常开发

```bash
# 1. 开发功能
vim src/feature.ts

# 2. 添加并生成 commit
git add src/feature.ts
gita commit --interactive

# 3. 继续开发
vim src/feature2.ts
git add .
gita commit

# 4. 推送到远程
git push
```

### 准备 PR

```bash
# 1. 创建功能分支
git checkout -b feature/new-feature

# 2. 开发并提交
# ... 开发过程 ...

# 3. 生成 PR 描述
gita pr --base main --output pr.md

# 4. 创建 PR
# 复制 pr.md 内容到 GitHub
```

### 发布版本

```bash
# 1. 生成 changelog
gita changelog --from v1.0.0 --output CHANGELOG.md

# 2. 审查并编辑
vim CHANGELOG.md

# 3. 提交 changelog
git add CHANGELOG.md
gita commit -m "docs: update changelog for v1.1.0"

# 4. 创建 tag
git tag v1.1.0
git push origin v1.1.0
```

---

## 🔗 相关链接

- GitHub: https://github.com/rad1229208927/gita
- Issues: https://github.com/rad1229208927/gita/issues
- OpenAI: https://platform.openai.com

---

**Happy Committing! 🦞**
