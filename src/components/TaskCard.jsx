const TaskCard = ({ task, onDelete, onEdit, onStatusChange }) => {
  const { id, title, description, dueDate, priority, status, createdAt } = task;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Sin fecha';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatCreationDate = (isoStr) => {
    if (!isoStr) return 'N/A';
    return new Date(isoStr).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isOverdue = () => {
    if (!dueDate || status === 'completada') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDate = new Date(dueDate + 'T00:00:00');
    return taskDate < today;
  };

  return (
    <div 
      className={`task-card task-card-${status.replace(' ', '-')}`} 
      id={`task-card-${id}`}
    >
      <div className="task-card-header">
        <h3 className="task-card-title">{title}</h3>
        <div className="task-card-badges">
          <span className={`badge badge-priority-${priority}`}>
            {priority}
          </span>
          <span className={`badge badge-status-${status.replace(' ', '-')}`}>
            {status}
          </span>
        </div>
      </div>

      {description && (
        <p className="task-card-desc">{description}</p>
      )}

      <div className="task-card-meta">
        <div className="task-meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>
            Vence: <strong className={isOverdue() ? 'task-date-alert' : ''}>{formatDate(dueDate)}</strong>
            {isOverdue() && <span className="task-date-alert" style={{ marginLeft: '6px' }}>(¡Vencida!)</span>}
          </span>
        </div>
        
        <div className="task-meta-item" style={{ fontSize: '0.75rem', opacity: 0.8 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>Creada: {formatCreationDate(createdAt)}</span>
        </div>
      </div>

      <div className="task-card-actions">
        {status !== 'completada' && (
          <button
            className="btn-icon btn-success-hover"
            style={{ color: 'var(--status-completed)' }}
            onClick={() => onStatusChange(id, 'completada')}
            title="Marcar como completada"
            id={`btn-complete-${id}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </button>
        )}

        <button
          className="btn-icon"
          onClick={() => onEdit(task)}
          title="Editar tarea"
          id={`btn-edit-${id}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>

        <button
          className="btn-icon btn-danger-hover"
          style={{ color: 'var(--priority-high)' }}
          onClick={() => {
            if (window.confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
              onDelete(id);
            }
          }}
          title="Eliminar tarea"
          id={`btn-delete-${id}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
