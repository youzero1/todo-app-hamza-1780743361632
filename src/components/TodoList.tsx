import { ClipboardList } from 'lucide-react';
import TodoItemRow from '@/components/TodoItemRow';
import type { TodoItem } from '@/types';

type TodoListProps = {
  items: TodoItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoList({ items, onToggle, onDelete, onEdit }: TodoListProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <ClipboardList size={48} strokeWidth={1.2} className="mb-3 opacity-50" />
        <p className="text-lg font-medium">No tasks here!</p>
        <p className="text-sm mt-1">Add a new task above to get started.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => (
        <TodoItemRow
          key={item.id}
          item={item}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
