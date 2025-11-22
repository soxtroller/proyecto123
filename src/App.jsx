// src/App.jsx
import React, { useEffect, useRef, useState } from "react";
import Home from "./pages/Home";

/* Storage keys */
const TASKS_KEY = "agestion_todo_tasks_v_full";
const ARCHIVE_KEY = "agestion_archive_v_full";
const THEME_KEY = "agestion_theme_v1";
const FILTER_KEY = "agestion_filter_v1";

/* util generar id */
const newId = (() => {
  let n = Date.now();
  return () => ++n;
})();

/* Sound helper (small beep) */
function playTone(type = "click") {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    if (type === "add") { o.frequency.value = 880; g.gain.value = 0.02; o.type = "sine"; }
    else if (type === "delete") { o.frequency.value = 220; g.gain.value = 0.03; o.type = "sawtooth"; }
    else if (type === "complete") { o.frequency.value = 1320; g.gain.value = 0.01; o.type = "triangle"; }
    else { o.frequency.value = 660; g.gain.value = 0.015; }
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
    o.stop(ctx.currentTime + 0.17);
  } catch (e) { /* ignore */ }
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [archive, setArchive] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [filter, setFilter] = useState("all");
  const remindersRef = useRef({}); // id -> timeoutId
  const mountedRef = useRef(false);

  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(TASKS_KEY);
      if (raw) setTasks(JSON.parse(raw));
      const arc = localStorage.getItem(ARCHIVE_KEY);
      if (arc) setArchive(JSON.parse(arc));
      const th = localStorage.getItem(THEME_KEY);
      if (th) setTheme(th);
      const f = localStorage.getItem(FILTER_KEY);
      if (f) setFilter(f);
    } catch (e) {
      console.error("Load error", e);
    }
    mountedRef.current = true;
  }, []);

  // persist
  useEffect(() => {
    try { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)); } catch (e) {}
  }, [tasks]);

  useEffect(() => {
    try { localStorage.setItem(ARCHIVE_KEY, JSON.stringify(archive)); } catch (e) {}
  }, [archive]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(FILTER_KEY, filter);
  }, [filter]);

  // schedule reminders when tasks change (clear existing timers and reschedule)
  useEffect(() => {
    // clear previous timers
    Object.values(remindersRef.current).forEach((t) => clearTimeout(t));
    remindersRef.current = {};

    // schedule for tasks that have a dueAt and reminderOn true and not archived
    tasks.forEach((task) => {
      if (task.dueAt && task.remind && !task.reminderScheduled) {
        tryScheduleReminder(task);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks]);

  function tryScheduleReminder(task) {
    if (!task || !task.dueAt || !task.remind) return;
    const due = new Date(task.dueAt).getTime();
    const now = Date.now();
    const delta = due - now;
    if (delta <= 0) return; // past
    const id = task.id;
    const timeoutId = setTimeout(() => {
      // show notification
      showNotification(`Recordatorio: ${task.text}`, {
        body: task.category ? `Categoría: ${task.category}` : undefined,
      });
      // play tone
      playTone("complete");
      // mark that it fired (we keep reminder on but you could toggle)
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, reminderScheduled: false } : t)));
      delete remindersRef.current[id];
    }, delta);
    remindersRef.current[id] = timeoutId;
    // mark scheduled in task to prevent double scheduling across reload cycle - we won't persist this flag long term
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, reminderScheduled: true } : t)));
  }

  // Notification helper
  function showNotification(title, opts = {}) {
    try {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(title, opts);
      } else if ("Notification" in window && Notification.permission !== "denied") {
        Notification.requestPermission().then((perm) => {
          if (perm === "granted") new Notification(title, opts);
        });
      }
    } catch (e) {
      console.warn("Notification failed", e);
    }
  }

  // add task (supports category, dueAt ISO, subtasks array, attachment base64, pin)
  const addTask = ({ text, category = "General", dueAt = null, remind = false, subtasks = [], attachment = null }) => {
    if (!text || !text.trim()) return;
    const id = newId();
    const newTask = {
      id,
      text: text.trim(),
      category,
      dueAt, // ISO or null
      remind,
      subtasks: subtasks.map((s, idx) => ({ id: `${id}-sub-${idx+1}`, text: s, done: false })),
      attachment,
      pinned: false,
      completed: false,
      createdAt: new Date().toISOString(),
      adding: true,
      removing: false,
      reminderScheduled: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    playTone("add");
    // schedule reminder if applicable (will be picked by effect)
    return newTask;
  };

  const toggleComplete = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    const t = tasks.find((x) => x.id === id);
    playTone(t && !t?.completed ? "complete" : "click");
  };

  const deleteTask = (id, meta = { reason: "deleted" }) => {
    // mark removing
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, removing: true } : t)));
    setTimeout(() => {
      setTasks((prev) => {
        const toArchive = prev.find((t) => t.id === id);
        if (toArchive) {
          const archived = { ...toArchive, archivedAt: new Date().toISOString(), meta };
          setArchive((a) => [archived, ...a]);
        }
        return prev.filter((t) => t.id !== id);
      });
    }, 420);
    playTone("delete");
  };

  const clearCompleted = () => {
    const completedItems = tasks.filter((t) => t.completed);
    if (completedItems.length === 0) return;
    setTasks((prev) => prev.map((t) => (t.completed ? { ...t, removing: true } : t)));
    setTimeout(() => {
      setTasks((prev) => prev.filter((t) => !t.completed));
      setArchive((a) => [...completedItems.map(c => ({ ...c, archivedAt: new Date().toISOString(), meta: { reason: "completed" } })), ...a]);
    }, 420);
    playTone("delete");
  };

  const restoreFromArchive = (archiveId) => {
    const item = archive.find((a) => a.id === archiveId);
    if (!item) return;
    const restored = { ...item, restoringAt: new Date().toISOString(), adding: true, removing: false };
    setTasks((prev) => [restored, ...prev]);
    setArchive((prev) => prev.filter((a) => a.id !== archiveId));
    setTimeout(() => {
      setTasks((prev) => prev.map((t) => (t.id === restored.id ? { ...t, adding: false } : t)));
    }, 520);
    playTone("add");
  };

  // update task (for attachments, subtasks, dueAt edit, pin)
  const updateTask = (id, patch) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  // pin toggle
  const togglePin = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t)));
  };

  // search and filter helpers will be implemented in Home component UI; here we expose raw state and setters
  const pendingCount = tasks.filter((t) => !t.completed).length;

  // export / import project
  const exportJSON = () => {
    const payload = { tasks, archive, theme, filter, exportedAt: new Date().toISOString() };
    return JSON.stringify(payload, null, 2);
  };
  const importJSON = (jsonString) => {
    try {
      const obj = JSON.parse(jsonString);
      if (obj.tasks) setTasks(obj.tasks);
      if (obj.archive) setArchive(obj.archive);
      if (obj.theme) setTheme(obj.theme);
      if (obj.filter) setFilter(obj.filter);
      playTone("add");
    } catch (e) {
      console.error("import fail", e);
      alert("Error al importar JSON: formato inválido");
    }
  };

  return (
    <Home
      tasks={tasks}
      addTask={addTask}
      toggleComplete={toggleComplete}
      deleteTask={deleteTask}
      clearCompleted={clearCompleted}
      pendingCount={pendingCount}
      theme={theme}
      setTheme={setTheme}
      filter={filter}
      setFilter={setFilter}
      archive={archive}
      restoreFromArchive={restoreFromArchive}
      updateTask={updateTask}
      togglePin={togglePin}
      exportJSON={exportJSON}
      importJSON={importJSON}
    />
  );
}
