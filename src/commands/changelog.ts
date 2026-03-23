import chalk from 'chalk';
import ora from 'ora';
import { getCommitHistoryFull } from '../utils/git.js';
import { callAI } from '../ai/provider.js';
import { formatChangelogEntry } from '../utils/format.js';

interface ChangelogOptions {
  from?: string;
  to?: string;
  model?: string;
  language?: string;
  output?: string;
  format?: string;
}

/**
 * Generate AI-powered changelog
 */
export async function generateChangelog(options: ChangelogOptions): Promise<void> {
  const spinner = ora('Fetching commit history...').start();
  
  try {
    const history = await getCommitHistoryFull(options.from, options.to);
    
    if (!history.trim()) {
      spinner.stop();
      console.log(chalk.yellow('⚠️  No commit history found.'));
      return;
    }
    
    spinner.text = 'Generating changelog...';
    
    // Build prompt
    const prompt = buildChangelogPrompt(history, options);
    
    // Call AI
    const response = await callAI(prompt, options.model);
    
    spinner.stop();
    
    // Display
    console.log(chalk.cyan('\n📋 Generated Changelog:\n'));
    console.log(chalk.white(response));
    
    // Save to file if specified
    if (options.output) {
      const fs = await import('fs');
      fs.writeFileSync(options.output, response);
      console.log(chalk.green(`\n✅ Saved to ${options.output}`));
    }
    
  } catch (error) {
    spinner.stop();
    throw error;
  }
}

/**
 * Build prompt for changelog generation
 */
function buildChangelogPrompt(history: string, options: ChangelogOptions): string {
  const languageNames: Record<string, string> = {
    en: 'English',
    zh: 'Chinese',
    es: 'Spanish',
    fr: 'French',
    de: 'German'
  };
  
  return `You are a technical writer. Analyze the following git commit history and generate a well-organized changelog.

<commits>
${history}
</commits>

Generate a changelog in ${languageNames[options.language] || 'English'} that:

1. Groups changes by type (Features, Bug Fixes, Improvements, Documentation, etc.)
2. Uses clear, user-friendly language
3. Highlights breaking changes if any
4. Includes version tag if available

Format as markdown with proper headings and bullet points.

Output ONLY the changelog content, nothing else.`;
}
