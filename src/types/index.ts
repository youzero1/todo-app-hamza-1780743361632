export type Priority = 'low' | 'medium' | 'high';

export type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: number;
};

export type FilterType = 'all' | 'active' | 'completed';
