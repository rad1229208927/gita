import { execa } from 'execa';

/**
 * Check if git is installed
 */
export async function checkGitInstalled(): Promise<void> {
  try {
    await execa('git', ['--version']);
  } catch (error) {
    throw new Error('Git is not installed. Please install git first.');
  }
}

/**
 * Check if current directory is a git repository
 */
export async function checkGitRepo(): Promise<void> {
  try {
    await execa('git', ['rev-parse', '--git-dir']);
  } catch (error) {
    throw new Error('Not a git repository. Please run this inside a git repository.');
  }
}

/**
 * Get the current branch name
 */
export async function getCurrentBranch(): Promise<string> {
  const { stdout } = await execa('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
  return stdout.trim();
}

/**
 * Get staged diff
 */
export async function getStagedDiff(): Promise<string> {
  try {
    const { stdout } = await execa('git', ['diff', '--cached', '--no-color']);
    return stdout;
  } catch (error) {
    return '';
  }
}

/**
 * Get all changes diff (staged + unstaged)
 */
export async function getAllDiff(): Promise<string> {
  try {
    const { stdout } = await execa('git', ['diff', '--no-color']);
    return stdout;
  } catch (error) {
    return '';
  }
}

/**
 * Get diff between two branches
 */
export async function getBranchDiff(base: string, head?: string): Promise<string> {
  const currentHead = head || await getCurrentBranch();
  try {
    const { stdout } = await execa('git', ['diff', `${base}...${currentHead}`, '--no-color']);
    return stdout;
  } catch (error) {
    throw new Error(`Failed to get diff between ${base} and ${currentHead}`);
  }
}

/**
 * Get commit history
 */
export async function getCommitHistory(from?: string, to: string = 'HEAD'): Promise<string> {
  const range = from ? `${from}..${to}` : to;
  try {
    const { stdout } = await execa('git', [
      'log',
      range,
      '--pretty=format:%h %s',
      '--no-color'
    ]);
    return stdout;
  } catch (error) {
    throw new Error('Failed to get commit history');
  }
}

/**
 * Get commit history with full messages
 */
export async function getCommitHistoryFull(from?: string, to: string = 'HEAD'): Promise<string> {
  const range = from ? `${from}..${to}` : to;
  try {
    const { stdout } = await execa('git', [
      'log',
      range,
      '--pretty=format:COMMIT_START%n%H%n%an%n%ae%n%ai%n%s%n%b%nCOMMIT_END',
      '--no-color'
    ]);
    return stdout;
  } catch (error) {
    throw new Error('Failed to get commit history');
  }
}

/**
 * Stage files
 */
export async function stageFiles(files: string[]): Promise<void> {
  await execa('git', ['add', ...files]);
}

/**
 * Commit with message
 */
export async function commit(message: string): Promise<void> {
  await execa('git', ['commit', '-m', message]);
}

/**
 * Get repository root
 */
export async function getRepoRoot(): Promise<string> {
  const { stdout } = await execa('git', ['rev-parse', '--show-toplevel']);
  return stdout.trim();
}
