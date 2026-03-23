import chalk from 'chalk';
import { generateCommitMessage } from './commit.js';
import { generatePRDescription } from './pr.js';
import { generateChangelog } from './changelog.js';

/**
 * Interactive mode
 */
export async function interactiveMode(): Promise<void> {
  const { default: inquirer } = await import('inquirer');
  
  console.log(chalk.cyan('\n🤖 Welcome to GitAI Interactive Mode!\n'));
  
  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        { name: '📝 Generate commit message', value: 'commit' },
        { name: '🔀 Generate PR description', value: 'pr' },
        { name: '📋 Generate changelog', value: 'changelog' },
        { name: '❌ Exit', value: 'exit' }
      ]
    }
  ]);
  
  switch (action) {
    case 'commit':
      await generateCommitMessage({ interactive: true });
      break;
    case 'pr':
      const { base } = await inquirer.prompt([
        {
          type: 'input',
          name: 'base',
          message: 'Base branch:',
          default: 'main'
        }
      ]);
      await generatePRDescription({ base });
      break;
    case 'changelog':
      const { from } = await inquirer.prompt([
        {
          type: 'input',
          name: 'from',
          message: 'Start from tag (optional):',
          default: ''
        }
      ]);
      await generateChangelog({ from: from || undefined });
      break;
    case 'exit':
      console.log(chalk.green('👋 Goodbye!'));
      break;
  }
}
