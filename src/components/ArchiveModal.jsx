import React from "react";

/**
 * Props:
 * - open (bool)
 * - onClose()
 * - archive (array)
 * - onRestore(id)
 */
export default function ArchiveModal({ open, onClose, archive = [], onRestore }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3>Historial de tareas</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {archive.length === 0 ? (
            <p className="muted">No hay elementos en el historial.</p>
          ) : (
            <ul className="archive-list">
              {archive.map((a) => (
                <li key={a.id} className="archive-item">
                  <div className="archive-text">
                    <div className="title">{a.text}</div>
                    <div className="meta">Archivado: {new Date(a.archivedAt).toLocaleString()} • {a.meta?.reason || "eliminado"}</div>
                  </div>
                  <div className="archive-actions">
                    <button onClick={() => onRestore(a.id)} className="restore-btn">Restaurar</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="modal-footer">
          <small>Historial persistente. Puedes restaurar cualquier tarea a la lista.</small>
        </div>
      </div>
    </div>
  );
}
