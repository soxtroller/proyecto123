import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onToggle, onDelete }) {
  return (
    <ul className="todo-list" aria-live="polite">
      {tasks.length === 0 ? (
        <li className="empty-illustration">✨ No hay tareas — añade la primera</li>
      ) : (
        tasks.map((task) => (
          <TodoItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
        ))
      )}
    </ul>
  );
}
