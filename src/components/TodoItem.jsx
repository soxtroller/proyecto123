import React, { useEffect, useState } from "react";

export default function TodoItem({ task, onToggle, onDelete }) {
  const [localState, setLocalState] = useState({ adding: !!task.adding, removing: !!task.removing });

  useEffect(() => {
    if (task.adding) setTimeout(() => setLocalState((s) => ({ ...s, adding: false })), 520);
  }, [task.adding]);

  useEffect(() => {
    if (task.removing) setLocalState((s) => ({ ...s, removing: true }));
  }, [task.removing]);

  return (
    <li className={["todo-item", task.completed ? "completed" : "", localState.adding ? "is-adding" : "", localState.removing ? "is-removing" : ""].join(" ")}>
      <label className="item-left">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} aria-label={`Marcar ${task.text}`} />
        <span className="item-text">{task.text}</span>
      </label>

      <div className="item-actions">
        <button className="delete-btn" onClick={() => onDelete(task.id, { reason: "deleted" })} aria-label={`Eliminar ${task.text}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <path d="M3 6h18M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6M10 6V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </button>
      </div>
    </li>
  );
}
