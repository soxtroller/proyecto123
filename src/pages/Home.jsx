import React, { useState } from "react";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import Particles from "../components/Particles";
import ArchiveModal from "../components/ArchiveModal";

/* Ajusta: IMPORTANTE - Particles debe estar en z-index 0; el contenido encima */
export default function Home(props) {
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    pendingCount,
    theme,
    setTheme,
    filter,
    setFilter,
    archive,
    restoreFromArchive,
  } = props;

  const [archiveOpen, setArchiveOpen] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(true); // show onboarding first time

  // tutorial steps (simple)
  const steps = [
  { 
    title: "Bienvenido", 
    text: "Esta es tu herramienta personal para organizar tus tareas de forma simple, elegante y visual." 
  },
  { 
    title: "Agregar tareas", 
    text: "Escribe lo que deseas hacer y presiona Añadir. Cada tarea nueva aparecerá con una animación suave." 
  },
  { 
    title: "Pendientes y completadas", 
    text: "Marca una tarea para completarla. Puedes ver todas, solo pendientes o solo completadas." 
  },
  { 
    title: "Historial", 
    text: "Si borras una tarea, no te preocupes: puedes recuperarla desde el historial cuando quieras." 
  },
  { 
    title: "Tema claro/oscuro", 
    text: "Puedes cambiar entre modo claro u oscuro cuando quieras. El diseño se adapta automáticamente." 
  },
  { 
    title: "Listo", 
    text: "Hecho por JUAN JOSE. Todos los derechos reservados." 
  }
];


  const [stepIndex, setStepIndex] = useState(0);

  return (
    <>
      <Particles theme={theme} />

      <div className="app-ui" style={{ position: "relative", zIndex: 1 }}>
        <div className="container">
          <header className="header">
            <div className="title-wrap">
              <div className="logo">✨</div>
              <div>
                <h1>Golden Tasks — Neon Edition</h1>
                <p className="subtitle">Organiza, recupera y brilla</p>
              </div>
            </div>

            <div className="controls">
              <div className="filter-group" role="tablist" aria-label="Filtrar tareas">
                <button className={`filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>Todas</button>
                <button className={`filter-btn ${filter === "pending" ? "active" : ""}`} onClick={() => setFilter("pending")}>Pendientes</button>
                <button className={`filter-btn ${filter === "done" ? "active" : ""}`} onClick={() => setFilter("done")}>Completadas</button>
              </div>

              <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                {theme === "dark" ? "☀️" : "🌙"}
              </button>

              <button className="ghost-btn" onClick={() => setArchiveOpen(true)}>Historial</button>
            </div>
          </header>

          <main>
            <TodoInput onAdd={addTask} />
            <div className="info-row">
              <span className="pending">Tareas pendientes: <strong>{pendingCount}</strong></span>
              <div className="action-row">
                <button className="ghost-btn" onClick={clearCompleted}>Borrar completadas</button>
              </div>
            </div>

            <TodoList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
          </main>

          <footer className="footer">
            <small>Hecho por JUAN JOSE — Todos los derechos reservados</small>
          </footer>
        </div>
      </div>

      <ArchiveModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        archive={archive}
        onRestore={(id) => { restoreFromArchive(id); }}
      />

      {/** Tutorial / Onboarding modal */}
      {tutorialOpen && (
        <div className="onboarding-backdrop">
          <div className="onboarding-card">
            <h2>{steps[stepIndex].title}</h2>
            <p>{steps[stepIndex].text}</p>

            <div className="onboarding-controls">
              <button className="ghost-btn" onClick={() => { setTutorialOpen(false); }}>Omitir</button>
              <div>
                <button className="ghost-btn" disabled={stepIndex===0} onClick={() => setStepIndex(i=>Math.max(0,i-1))}>Anterior</button>
                <button className="add-btn" onClick={() => {
                  if (stepIndex === steps.length - 1) setTutorialOpen(false);
                  else setStepIndex(i => i+1);
                }}>{stepIndex === steps.length - 1 ? "Listo" : "Siguiente"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
