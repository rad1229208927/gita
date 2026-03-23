import { describe, it, expect } from 'vitest';
import { formatCommitMessage } from '../src/utils/format.js';

describe('formatCommitMessage', () => {
  it('should trim whitespace', () => {
    expect(formatCommitMessage('  feat: test  ')).toBe('feat: test');
  });

  it('should remove markdown code blocks', () => {
    const input = '```\nfeat: test\n```\nSome text';
    expect(formatCommitMessage(input)).toBe('feat: test');
  });

  it('should remove prefixes', () => {
    expect(formatCommitMessage("Here's the commit message: feat: test"))
      .toBe('feat: test');
  });

  it('should limit subject length', () => {
    const long = 'a'.repeat(100);
    const result = formatCommitMessage(long);
    expect(result.length).toBeLessThanOrEqual(72);
  });

  it('should handle empty input', () => {
    expect(formatCommitMessage('')).toBe('');
  });
});
