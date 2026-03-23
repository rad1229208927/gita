import chalk from 'chalk';
import ora from 'ora';
import { getBranchDiff, getCurrentBranch } from '../utils/git.js';
import { callAI } from '../ai/provider.js';
import { formatPRDescription } from '../utils/format.js';

interface PROptions {
  base?: string;
  title?: boolean;
  model?: string;
  language?: string;
  output?: string;
  copy?: boolean;
}

/**
 * Generate AI-powered PR description
 */
export async function generatePRDescription(options: PROptions): Promise<void> {
  const spinner = ora('Analyzing branch diff...').start();
  
  try {
    const currentBranch = await getCurrentBranch();
    const diff = await getBranchDiff(options.base || 'main', currentBranch);
    
    if (!diff.trim()) {
      spinner.stop();
      console.log(chalk.yellow('⚠️  No differences found between branches.'));
      return;
    }
    
    spinner.text = 'Generating PR description...';
    
    // Build prompt
    const prompt = buildPRPrompt(diff, options);
    
    // Call AI
    const response = await callAI(prompt, options.model);
    
    spinner.stop();
    
    // Parse response
    const { title, description } = parsePRResponse(response);
    
    // Format
    const formatted = formatPRDescription(title, description);
    
    // Display
    console.log(chalk.cyan('\n🔀 Generated PR Description:\n'));
    console.log(chalk.white(formatted));
    
    // Save to file if specified
    if (options.output) {
      const fs = await import('fs');
      fs.writeFileSync(options.output, formatted);
      console.log(chalk.green(`\n✅ Saved to ${options.output}`));
    }
    
    // Copy to clipboard if requested
    if (options.copy) {
      try {
        const { execa } = await import('execa');
        await execa('echo', [formatted], { stdout: 'pipe' });
        console.log(chalk.green('✅ Copied to clipboard'));
      } catch (error) {
        console.log(chalk.yellow('⚠️  Could not copy to clipboard'));
      }
    }
    
  } catch (error) {
    spinner.stop();
    throw error;
  }
}

/**
 * Build prompt for PR generation
 */
function buildPRPrompt(diff: string, options: PROptions): string {
  const languageNames: Record<string, string> = {
    en: 'English',
    zh: 'Chinese',
    es: 'Spanish',
    fr: 'French',
    de: 'German'
  };
  
  return `You are an expert software developer. Analyze the following git diff between branches and generate a comprehensive PR description.

<diff>
${diff}
</diff>

Generate a PR description in ${languageNames[options.language] || 'English'} that includes:

1. **Title**: A concise, descriptive title (under 100 characters)
2. **Description**: What changes were made and why
3. **Changes**: Bullet list of key changes
4. **Testing**: Any testing notes if relevant
5. **Checklist**: Standard PR checklist items

Format the output as:
TITLE: <title>
DESCRIPTION: <description>

Be clear, professional, and helpful for reviewers.`;
}

/**
 * Parse AI response for PR
 */
function parsePRResponse(response: string): { title: string; description: string } {
  const titleMatch = response.match(/TITLE:\s*(.+?)(?:\n|$)/i);
  const descMatch = response.match(/DESCRIPTION:\s*(.+?)$/is);
  
  const title = titleMatch ? titleMatch[1].trim() : 'PR Title';
  const description = descMatch ? descMatch[1].trim() : response;
  
  return { title, description };
}
