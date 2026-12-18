export interface ITask {
  id?: number;
  title: string;
  description: string;
  is_completed: boolean;
  created_at?: Date | string;
}

export type TaskRowInput = {
  id?: number;
  title: string;
  description?: string | null;
  is_completed?: boolean | number;
  created_at?: Date | string;
};

export class Task implements ITask {
  id?: number;
  title: string;
  description: string;
  is_completed: boolean;
  created_at?: Date | string;

  constructor(data: Partial<ITask> = {}) {
    this.id = data.id;
    this.title = typeof data.title === 'string' ? data.title.trim() : '';
    this.description = typeof data.description === 'string' ? data.description.trim() : '';
    this.is_completed = Boolean(data.is_completed);
    this.created_at = data.created_at;
  }

  toggleStatus(): boolean {
    this.is_completed = !this.is_completed;
    return this.is_completed;
  }

  toJSON(): ITask {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      is_completed: this.is_completed,
      created_at: this.created_at
    };
  }

  static fromRow(row: TaskRowInput): Task {
    return new Task({
      id: row.id,
      title: row.title,
      description: row.description ?? '',
      is_completed: Boolean(row.is_completed),
      created_at: row.created_at
    });
  }
}
