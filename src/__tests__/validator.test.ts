import { validateTask, MAX_DESCRIPTION_LENGTH } from '../validator';

describe('validateTask', () => {
  test('accepts a well formed task', () => {
    const result = validateTask({ title: 'Write the report', description: 'Finish it before Friday' });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('rejects a missing title', () => {
    const result = validateTask({ title: '   ', description: 'No title here' });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Title is required');
  });

  test('rejects a title shorter than three characters', () => {
    const result = validateTask({ title: 'ab' });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Title must be at least 3 characters');
  });

  test('rejects a description longer than the limit', () => {
    const result = validateTask({ title: 'Valid title', description: 'x'.repeat(MAX_DESCRIPTION_LENGTH + 1) });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain(`Description must be at most ${MAX_DESCRIPTION_LENGTH} characters`);
  });
});
