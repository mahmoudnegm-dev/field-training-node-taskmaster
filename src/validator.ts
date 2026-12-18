import { ITask } from './task';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export const MIN_TITLE_LENGTH = 3;
export const MAX_TITLE_LENGTH = 150;
export const MAX_DESCRIPTION_LENGTH = 1000;

export function validateTask(input: Partial<ITask>): ValidationResult {
  const errors: string[] = [];
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const description = typeof input.description === 'string' ? input.description.trim() : '';

  if (title.length === 0) {
    errors.push('Title is required');
  } else if (title.length < MIN_TITLE_LENGTH) {
    errors.push(`Title must be at least ${MIN_TITLE_LENGTH} characters`);
  } else if (title.length > MAX_TITLE_LENGTH) {
    errors.push(`Title must be at most ${MAX_TITLE_LENGTH} characters`);
  }

  if (description.length > MAX_DESCRIPTION_LENGTH) {
    errors.push(`Description must be at most ${MAX_DESCRIPTION_LENGTH} characters`);
  }

  if (input.is_completed !== undefined && typeof input.is_completed !== 'boolean') {
    errors.push('is_completed must be a boolean value');
  }

  return { valid: errors.length === 0, errors };
}
