# GitAI 🤖

> **Commit Smarter, Not Harder**

AI-powered Git assistant that generates smart commit messages, PR descriptions, and changelogs by understanding your code changes.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

- 📝 **AI Commit Messages** - Automatically generate meaningful commit messages from your changes
- 🔀 **PR Descriptions** - Create comprehensive pull request descriptions with change summaries
- 📋 **Changelog Generation** - Auto-generate changelogs from commit history
- 🎮 **Interactive Mode** - User-friendly interactive CLI
- 🌍 **Multi-language** - Support for English, Chinese, Spanish, French, German
- ⚙️ **Conventional Commits** - Optional Conventional Commits format support
- 🤖 **Multi-model** - Support for GPT-4, GPT-3.5, Claude, Gemini

---

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/rad1229208927/gita.git
cd gita

# Install dependencies
npm install

# Build
npm run build

# Link globally (optional)
npm link
```

### Configuration

```bash
# Set your OpenAI API key
export OPENAI_API_KEY=sk-your-key-here

# Or create a config file
gita config set aiApiKey sk-your-key-here
```

### Usage

```bash
# Generate commit message from staged changes
gita commit

# Generate commit message with all changes
gita commit --all

# Interactive mode
gita interactive

# Generate PR description
gita pr --base main

# Generate changelog
gita changelog --from v1.0.0
```

---

## 📖 Commands

### `gita commit`

Generate AI-powered commit message.

```bash
# Basic usage (staged changes)
gita commit

# Include all changes
gita commit --all

# Specify language
gita commit --language zh

# Use Conventional Commits format
gita commit --conventional

# Interactive edit before commit
gita commit --interactive

# Dry run (show message without committing)
gita commit --dry-run

# Use specific AI model
gita commit --model gpt-4
```

### `gita pr`

Generate PR description from branch diff.

```bash
# Compare with main branch
gita pr

# Compare with specific branch
gita pr --base develop

# Include PR title
gita pr --title

# Save to file
gita pr --output pr-description.md

# Copy to clipboard
gita pr --copy
```

### `gita changelog`

Generate changelog from commit history.

```bash
# All history
gita changelog

# From specific tag
gita changelog --from v1.0.0

# Between two tags
gita changelog --from v1.0.0 --to v1.1.0

# Save to file
gita changelog --output CHANGELOG.md
```

### `gita interactive`

Launch interactive mode with menu-driven interface.

```bash
gita interactive
# or
gita i
```

---

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENAI_API_KEY` | OpenAI API key | - |
| `GITAI_API_KEY` | Alternative API key | - |

### Config File

Location: `~/.gita/config.json`

```json
{
  "aiModel": "gpt-3.5-turbo",
  "language": "en",
  "conventionalCommits": true
}
```

---

## 🤖 Supported AI Models

| Model | Provider | Description |
|-------|----------|-------------|
| `gpt-4` | OpenAI | Most powerful, best quality |
| `gpt-3.5-turbo` | OpenAI | Fast and cost-effective |
| `claude-3-opus` | Anthropic | Excellent for code |
| `claude-3-sonnet` | Anthropic | Balanced performance |
| `gemini-pro` | Google | Google AI model |

---

## 📝 Examples

### Example 1: Quick Commit

```bash
# Stage your changes
git add .

# Generate and commit
gita commit

# Output:
# 📝 Generated commit message:
# feat(parser): add support for YAML configuration
#
# ✅ Committed successfully!
```

### Example 2: PR Description

```bash
# On feature branch
gita pr --base main --output pr.md

# Output saved to pr.md, ready to copy to GitHub
```

### Example 3: Release Changelog

```bash
# Generate changelog for release
gita changelog --from v1.0.0 --output CHANGELOG.md
```

---

## 🛠️ Development

```bash
# Install dependencies
npm install

# Development mode
npm run dev -- commit

# Build
npm run build

# Test
npm test

# Lint
npm run lint
```

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

Built with ❤️ using:
- [Commander.js](https://github.com/tj/commander.js)
- [Chalk](https://github.com/chalk/chalk)
- [Ora](https://github.com/sindresorhus/ora)
- [OpenAI](https://openai.com/)

---

## 📬 Issues & Contributions

- Report bugs: [GitHub Issues](https://github.com/rad1229208927/gita/issues)
- Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

---

**Made with 🦞 by OpenClaw**
