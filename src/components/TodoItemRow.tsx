import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import type { TodoItem } from '@/types';

type TodoItemRowProps = {
  item: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const priorityStyles: Record<string, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

export default function TodoItemRow({ item, onToggle, onDelete, onEdit }: TodoItemRowProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);

  function handleSave(): void {
    if (editText.trim()) {
      onEdit(item.id, editText);
    }
    setEditing(false);
  }

  function handleCancel(): void {
    setEditText(item.text);
    setEditing(false);
  }

  return (
    <div
      className={clsx(
        'flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 group',
        item.completed
          ? 'bg-gray-50 border-gray-100 opacity-70'
          : 'bg-white border-gray-200 shadow-sm hover:shadow-md'
      )}
    >
      <button
        onClick={() => onToggle(item.id)}
        className={clsx(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
          item.completed
            ? 'bg-blue-500 border-blue-500 text-white'
            : 'border-gray-300 hover:border-blue-400'
        )}
      >
        {item.completed && <Check size={13} strokeWidth={3} />}
      </button>

      {editing ? (
        <input
          autoFocus
          value={editText}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') handleSave();
            if (e.key === 'Escape') handleCancel();
          }}
          className="flex-1 px-2 py-1 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800"
        />
      ) : (
        <span
          className={clsx(
            'flex-1 text-gray-800 text-sm',
            item.completed && 'line-through text-gray-400'
          )}
        >
          {item.text}
        </span>
      )}

      <span
        className={clsx(
          'text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0',
          priorityStyles[item.priority]
        )}
      >
        {item.priority}
      </span>

      {editing ? (
        <div className="flex gap-1">
          <button
            onClick={handleSave}
            className="p-1.5 rounded-lg text-green-500 hover:bg-green-50 transition-colors"
          >
            <Check size={16} />
          </button>
          <button
            onClick={handleCancel}
            className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setEditing(true)}
            className="p-1.5 rounded-lg text-blue-400 hover:bg-blue-50 transition-colors"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
