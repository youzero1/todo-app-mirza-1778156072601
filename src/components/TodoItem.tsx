import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import styles from './TodoItem.module.css';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function handleEditSubmit() {
    if (editValue.trim()) {
      onEdit(todo.id, editValue);
    } else {
      setEditValue(todo.text);
    }
    setEditing(false);
  }

  function handleEditKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') {
      setEditValue(todo.text);
      setEditing(false);
    }
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed, editing && styles.editing)}>
      <button
        className={styles.checkbox}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
      >
        <span className={styles.checkboxInner}>
          {todo.completed && <Check size={13} strokeWidth={3} />}
        </span>
      </button>

      {editing ? (
        <input
          ref={inputRef}
          className={styles.editInput}
          value={editValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={handleEditKeyDown}
        />
      ) : (
        <span
          className={styles.text}
          onDoubleClick={() => {
            setEditValue(todo.text);
            setEditing(true);
          }}
        >
          {todo.text}
        </span>
      )}

      <div className={styles.actions}>
        {editing ? (
          <>
            <button className={clsx(styles.actionBtn, styles.saveBtn)} onClick={handleEditSubmit} aria-label="Save">
              <Check size={15} strokeWidth={2.5} />
            </button>
            <button
              className={clsx(styles.actionBtn, styles.cancelBtn)}
              onClick={() => {
                setEditValue(todo.text);
                setEditing(false);
              }}
              aria-label="Cancel"
            >
              <X size={15} strokeWidth={2.5} />
            </button>
          </>
        ) : (
          <>
            <button
              className={clsx(styles.actionBtn, styles.editBtn)}
              onClick={() => {
                setEditValue(todo.text);
                setEditing(true);
              }}
              aria-label="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              className={clsx(styles.actionBtn, styles.deleteBtn)}
              onClick={() => onDelete(todo.id)}
              aria-label="Delete"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
