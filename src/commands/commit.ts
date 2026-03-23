import chalk from 'chalk';
import ora from 'ora';
import { getStagedDiff, getAllDiff, commit } from '../utils/git.js';
import { callAI } from '../ai/provider.js';
import { formatCommitMessage } from '../utils/format.js';

interface CommitOptions {
  staged?: boolean;
  all?: boolean;
  file?: string;
  model?: string;
  language?: string;
  conventional?: boolean;
  interactive?: boolean;
  dryRun?: boolean;
}

/**
 * Generate AI-powered commit message
 */
export async function generateCommitMessage(options: CommitOptions): Promise<void> {
  const spinner = ora('Analyzing changes...').start();
  
  try {
    // Get diff
    let diff = '';
    if (options.file) {
      const fs = await import('fs');
      diff = fs.readFileSync(options.file, 'utf-8');
    } else if (options.all) {
      diff = await getAllDiff();
    } else {
      diff = await getStagedDiff();
    }
    
    if (!diff.trim()) {
      spinner.stop();
      console.log(chalk.yellow('⚠️  No changes to commit.'));
      return;
    }
    
    spinner.text = 'Generating commit message...';
    
    // Build prompt
    const prompt = buildCommitPrompt(diff, options);
    
    // Call AI
    const message = await callAI(prompt, options.model);
    
    spinner.stop();
    
    // Format message
    const formattedMessage = formatCommitMessage(message, options.conventional);
    
    // Display
    console.log(chalk.cyan('\n📝 Generated commit message:\n'));
    console.log(chalk.white(formattedMessage));
    
    // Dry run or interactive
    if (options.dryRun) {
      console.log(chalk.yellow('\n(Dry run - no commit made)'));
      return;
    }
    
    if (options.interactive) {
      const { default: inquirer } = await import('inquirer');
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: 'What would you like to do?',
          choices: [
            { name: '✅ Commit with this message', value: 'commit' },
            { name: '✏️  Edit message', value: 'edit' },
            { name: '❌ Cancel', value: 'cancel' }
          ]
        }
      ]);
      
      if (action === 'cancel') {
        console.log(chalk.yellow('Commit cancelled.'));
        return;
      }
      
      if (action === 'edit') {
        const { newMessage } = await inquirer.prompt([
          {
            type: 'editor',
            name: 'newMessage',
            message: 'Edit commit message:',
            default: formattedMessage
          }
        ]);
        await commit(newMessage);
        console.log(chalk.green('✅ Committed successfully!'));
        return;
      }
    }
    
    // Confirm and commit
    const { default: inquirer } = await import('inquirer');
    const { confirm } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: 'Commit with this message?',
        default: true
      }
    ]);
    
    if (confirm) {
      await commit(formattedMessage);
      console.log(chalk.green('✅ Committed successfully!'));
    } else {
      console.log(chalk.yellow('Commit cancelled.'));
    }
    
  } catch (error) {
    spinner.stop();
    throw error;
  }
}

/**
 * Build prompt for AI
 */
function buildCommitPrompt(diff: string, options: CommitOptions): string {
  const languageNames: Record<string, string> = {
    en: 'English',
    zh: 'Chinese',
    es: 'Spanish',
    fr: 'French',
    de: 'German'
  };
  
  let prompt = `You are an expert software developer. Analyze the following git diff and generate a commit message.

<diff>
${diff}
</diff>

`;
  
  if (options.conventional) {
    prompt += `Generate a commit message following the Conventional Commits specification.

Format: <type>(<scope>): <description>

Types:
- feat: A new feature
- fix: A bug fix
- docs: Documentation changes
- style: Code style changes (formatting, etc.)
- refactor: Code refactoring
- test: Adding or updating tests
- chore: Maintenance tasks

`;
  } else {
    prompt += `Generate a clear and concise commit message.

`;
  }
  
  prompt += `Requirements:
1. Write the message in ${languageNames[options.language] || 'English'}
2. Use imperative mood ("Add feature" not "Added feature")
3. Keep the subject line under 72 characters
4. Focus on WHAT changed and WHY, not HOW
5. Be specific and meaningful

Output ONLY the commit message, nothing else.`;
  
  return prompt;
}
