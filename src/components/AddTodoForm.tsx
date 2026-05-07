import { useState } from 'react';
import { Plus, ChevronsDownUp } from 'lucide-react';
import styles from './AddTodoForm.module.css';

type AddTodoFormProps = {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasTodos: boolean;
};

export default function AddTodoForm({ onAdd, onToggleAll, hasTodos }: AddTodoFormProps) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value);
      setValue('');
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {hasTodos && (
        <button
          type="button"
          className={styles.toggleAll}
          onClick={onToggleAll}
          title="Toggle all"
          aria-label="Toggle all todos"
        >
          <ChevronsDownUp size={18} />
        </button>
      )}
      <input
        className={styles.input}
        type="text"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        autoFocus
      />
      <button
        type="submit"
        className={styles.addBtn}
        disabled={!value.trim()}
        aria-label="Add todo"
      >
        <Plus size={20} strokeWidth={2.5} />
      </button>
    </form>
  );
}
