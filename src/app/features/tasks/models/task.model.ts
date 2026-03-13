export type TaskPriority = 'high' | 'medium' | 'low';

export type TaskFilter = 'all' | 'pending' | 'completed';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate: string;
  completed: boolean;
  createdAt: string;
}

export type CreateTaskDto = Omit<Task, 'id' | 'createdAt' | 'completed'>;
