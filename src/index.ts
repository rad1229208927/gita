#!/usr/bin/env node

/**
 * GitAI - AI-powered Git assistant
 * 
 * Generate smart commit messages, PR descriptions, and changelogs
 * using AI to understand your code changes.
 */

import { Command } from 'commander';
import chalk from 'chalk';
import { generateCommitMessage } from './commands/commit.js';
import { generatePRDescription } from './commands/pr.js';
import { generateChangelog } from './commands/changelog.js';
import { interactiveMode } from './commands/interactive.js';
import { checkGitInstalled, checkGitRepo } from './utils/git.js';
import { loadConfig } from './config/index.js';

const program = new Command();

// Load configuration
const config = await loadConfig();

program
  .name('gita')
  .description(chalk.cyan('🤖 AI-powered Git assistant - Generate smart commit messages, PR descriptions, and changelogs'))
  .version('1.0.0')
  .configureHelp({
    commandTerminator: ' ',
    styleHelp: () => chalk.white,
  });

// Commit command
program
  .command('commit')
  .description('📝 Generate AI-powered commit message from git diff')
  .option('-s, --staged', 'Use staged changes only (default: true)', true)
  .option('-a, --all', 'Include all changes (staged and unstaged)')
  .option('-f, --file <file>', 'Read diff from file instead of git')
  .option('-m, --model <model>', 'AI model to use', config.aiModel || 'gpt-3.5-turbo')
  .option('-l, --language <lang>', 'Output language (en|zh|es|fr|de)', config.language || 'en')
  .option('-c, --conventional', 'Use Conventional Commits format', true)
  .option('-i, --interactive', 'Interactive mode to edit before commit')
  .option('-n, --dry-run', 'Show message without committing')
  .action(async (options) => {
    try {
      await checkGitInstalled();
      await checkGitRepo();
      await generateCommitMessage(options);
    } catch (error) {
      console.error(chalk.red(`❌ Error: ${error.message}`));
      process.exit(1);
    }
  });

// PR command
program
  .command('pr')
  .alias('pull-request')
  .description('🔀 Generate AI-powered PR description from branch diff')
  .option('-b, --base <branch>', 'Base branch to compare against', 'main')
  .option('-t, --title', 'Generate PR title as well')
  .option('-m, --model <model>', 'AI model to use', config.aiModel || 'gpt-3.5-turbo')
  .option('-l, --language <lang>', 'Output language (en|zh|es|fr|de)', config.language || 'en')
  .option('-o, --output <file>', 'Save description to file')
  .option('--copy', 'Copy to clipboard (requires xclip/wl-clipboard)')
  .action(async (options) => {
    try {
      await checkGitInstalled();
      await checkGitRepo();
      await generatePRDescription(options);
    } catch (error) {
      console.error(chalk.red(`❌ Error: ${error.message}`));
      process.exit(1);
    }
  });

// Changelog command
program
  .command('changelog')
  .description('📋 Generate AI-powered changelog from git history')
  .option('-f, --from <tag>', 'Start from tag/commit')
  .option('-t, --to <tag>', 'End at tag/commit', 'HEAD')
  .option('-m, --model <model>', 'AI model to use', config.aiModel || 'gpt-3.5-turbo')
  .option('-l, --language <lang>', 'Output language (en|zh|es|fr|de)', config.language || 'en')
  .option('-o, --output <file>', 'Save changelog to file')
  .option('--format <format>', 'Output format (markdown|json|text)', 'markdown')
  .action(async (options) => {
    try {
      await checkGitInstalled();
      await checkGitRepo();
      await generateChangelog(options);
    } catch (error) {
      console.error(chalk.red(`❌ Error: ${error.message}`));
      process.exit(1);
    }
  });

// Interactive command
program
  .command('interactive')
  .alias('i')
  .description('🎮 Launch interactive mode')
  .action(async () => {
    try {
      await checkGitInstalled();
      await checkGitRepo();
      await interactiveMode();
    } catch (error) {
      console.error(chalk.red(`❌ Error: ${error.message}`));
      process.exit(1);
    }
  });

// Config command
program
  .command('config')
  .description('⚙️ Manage GitAI configuration')
  .argument('[action]', 'Action: get|set|list|reset')
  .argument('[key]', 'Configuration key')
  .argument('[value]', 'Configuration value')
  .action(async (action, key, value) => {
    // Config management logic
    console.log(chalk.yellow('Config management coming soon...'));
  });

// Model command
program
  .command('models')
  .description('🤖 List available AI models')
  .action(() => {
    console.log(chalk.cyan('\nAvailable AI Models:\n'));
    const models = [
      { name: 'gpt-4', provider: 'OpenAI', desc: 'Most powerful, best quality' },
      { name: 'gpt-3.5-turbo', provider: 'OpenAI', desc: 'Fast and cost-effective' },
      { name: 'claude-3-opus', provider: 'Anthropic', desc: 'Excellent for code' },
      { name: 'claude-3-sonnet', provider: 'Anthropic', desc: 'Balanced performance' },
      { name: 'gemini-pro', provider: 'Google', desc: 'Google AI model' },
    ];
    
    models.forEach((model, i) => {
      console.log(chalk.white(`  ${i + 1}. ${chalk.cyan(model.name)}`));
      console.log(chalk.gray(`     ${model.provider} - ${model.desc}`));
    });
    console.log();
  });

// Parse and run
await program.parseAsync(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp((text) => {
    return chalk.white(text)
      .replace(/(Usage:)/, chalk.cyan('$1'))
      .replace(/(Commands:)/, chalk.cyan('$1'))
      .replace(/(Options:)/, chalk.cyan('$1'))
      .replace(/(gita)/, chalk.green('$1'));
  });
}
