import TaskCard from './TaskCard';

const TaskList = ({ tasks, viewMode, onDelete, onEdit, onStatusChange }) => {
  if (tasks.length === 0) {
    return (
      <div className="tasks-empty" id="tasks-empty-state">
        <svg 
          className="empty-icon"
          width="64" 
          height="64" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="9" y1="15" x2="15" y2="15" />
          <line x1="9" y1="11" x2="15" y2="11" />
          <line x1="9" y1="19" x2="15" y2="19" />
        </svg>
        <h3 className="empty-title">No se encontraron tareas</h3>
        <p>Prueba a cambiar tus filtros o crea una nueva tarea para comenzar a organizar tu día.</p>
      </div>
    );
  }

  if (viewMode === 'kanban') {
    const pendingTasks = tasks.filter(t => t.status === 'pendiente');
    const progressTasks = tasks.filter(t => t.status === 'en progreso');
    const completedTasks = tasks.filter(t => t.status === 'completada');

    const columns = [
      {
        id: 'pendiente',
        title: 'Pendientes',
        colorClass: 'pendiente',
        items: pendingTasks,
        emptyMsg: 'Sin tareas pendientes'
      },
      {
        id: 'progreso',
        title: 'En Progreso',
        colorClass: 'progreso',
        items: progressTasks,
        emptyMsg: 'Sin tareas en progreso'
      },
      {
        id: 'completada',
        title: 'Completadas',
        colorClass: 'completada',
        items: completedTasks,
        emptyMsg: 'Sin tareas completadas'
      }
    ];

    return (
      <div className="kanban-board" id="kanban-board-element">
        {columns.map(col => (
          <div key={col.id} className="kanban-column" id={`kanban-column-${col.id}`}>
            <div className={`column-header column-header-${col.colorClass}`}>
              <h3 className="column-title">
                {col.title}
              </h3>
              <span className="column-count">{col.items.length}</span>
            </div>
            <div className="kanban-cards">
              {col.items.length > 0 ? (
                col.items.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    onStatusChange={onStatusChange}
                  />
                ))
              ) : (
                <p style={{ 
                  textAlign: 'center', 
                  color: 'var(--text-muted)', 
                  padding: '24px 0', 
                  fontSize: '0.9rem',
                  fontStyle: 'italic'
                }}>
                  {col.emptyMsg}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="tasks-grid" id="tasks-grid-element">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default TaskList;
