import styles from './TodoPage.module.css';
import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
    filtered,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
    todos,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <header className={styles.header}>
          <div className={styles.logo}>
            <CheckSquare size={28} strokeWidth={2} />
          </div>
          <h1 className={styles.title}>My Todos</h1>
        </header>

        <AddTodoForm onAdd={addTodo} onToggleAll={toggleAll} hasTodos={todos.length > 0} />

        {todos.length > 0 && (
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}

        <TodoList
          todos={filtered}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          filter={filter}
        />
      </div>
    </div>
  );
}
