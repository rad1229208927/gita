/**
 * Format commit message according to conventions
 */
export function formatCommitMessage(message: string, conventional: boolean = true): string {
  // Trim and clean up
  let formatted = message.trim();
  
  // Remove any markdown code blocks
  formatted = formatted.replace(/```[\s\S]*?```/g, '').trim();
  
  // Remove "Here's the commit message:" type prefixes
  formatted = formatted.replace(/^(here's?|here is|commit message:|generated message:)\s*/i, '').trim();
  
  // Ensure single line for subject
  const lines = formatted.split('\n').filter(line => line.trim());
  if (lines.length > 0) {
    formatted = lines[0].trim();
  }
  
  // Limit subject length
  if (formatted.length > 72) {
    formatted = formatted.substring(0, 69) + '...';
  }
  
  return formatted;
}

/**
 * Format PR description with markdown
 */
export function formatPRDescription(
  title: string,
  description: string,
  changes?: string[]
): string {
  let formatted = `# ${title.trim()}\n\n`;
  formatted += description.trim() + '\n\n';
  
  if (changes && changes.length > 0) {
    formatted += '## Changes\n\n';
    changes.forEach(change => {
      formatted += `- ${change}\n`;
    });
    formatted += '\n';
  }
  
  return formatted;
}

/**
 * Format changelog entry
 */
export function formatChangelogEntry(
  version: string,
  date: string,
  changes: Array<{ type: string; description: string }>
): string {
  let formatted = `## ${version} (${date})\n\n`;
  
  // Group by type
  const grouped: Record<string, string[]> = {};
  changes.forEach(change => {
    if (!grouped[change.type]) {
      grouped[change.type] = [];
    }
    grouped[change.type].push(change.description);
  });
  
  // Output grouped changes
  Object.entries(grouped).forEach(([type, descriptions]) => {
    formatted += `### ${capitalize(type)}\n\n`;
    descriptions.forEach(desc => {
      formatted += `- ${desc}\n`;
    });
    formatted += '\n';
  });
  
  return formatted;
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
