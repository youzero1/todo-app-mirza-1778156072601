import styles from './TodoList.module.css';
import TodoItem from '@/components/TodoItem';
import type { Todo, FilterType } from '@/types';
import { ClipboardList } from 'lucide-react';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  filter: FilterType;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit, filter }: TodoListProps) {
  if (todos.length === 0) {
    const messages: Record<FilterType, string> = {
      all: 'No todos yet. Add one above!',
      active: 'No active todos. Nice work!',
      completed: 'No completed todos yet.',
    };
    return (
      <div className={styles.empty}>
        <ClipboardList size={48} strokeWidth={1.2} className={styles.emptyIcon} />
        <p>{messages[filter]}</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
