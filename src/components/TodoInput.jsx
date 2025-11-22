import React, { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 420);
      return;
    }
    onAdd(value);
    setValue("");
  };

  return (
    <form className={`todo-input ${shake ? "shake" : ""}`} onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input aria-label="Nueva tarea" placeholder="¿Qué quieres hacer hoy?" value={value} onChange={(e) => setValue(e.target.value)} />
        <div className="input-hint">Enter • Añadir</div>
      </div>

      <button className="add-btn" type="submit" aria-label="Añadir tarea">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Añadir
      </button>
    </form>
  );
}
