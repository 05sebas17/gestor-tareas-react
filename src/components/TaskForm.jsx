import { useState } from 'react';

const TaskForm = ({ taskToEdit, onSubmit, onCancel }) => {
  const [title, setTitle] = useState(taskToEdit ? taskToEdit.title : '');
  const [description, setDescription] = useState(taskToEdit ? taskToEdit.description || '' : '');
  const [dueDate, setDueDate] = useState(taskToEdit ? taskToEdit.dueDate || '' : '');
  const [priority, setPriority] = useState(taskToEdit ? taskToEdit.priority || 'media' : 'media');
  const [status, setStatus] = useState(taskToEdit ? taskToEdit.status || 'pendiente' : 'pendiente');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('El título de la tarea es obligatorio.');
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      status,
    };

    onSubmit(taskData);

    if (!taskToEdit) {
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('media');
      setStatus('pendiente');
    }
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" id="task-form-element">
      {error && (
        <div className="auth-alert auth-alert-error" style={{ marginBottom: '16px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="form-group">
        <label className="form-label" htmlFor="task-title">Título *</label>
        <input
          type="text"
          id="task-title"
          className="form-input"
          placeholder="Escribe el título de la tarea..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="task-desc">Descripción</label>
        <textarea
          id="task-desc"
          className="form-input form-textarea"
          placeholder="Añade detalles sobre esta tarea..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="task-date">Fecha de Vencimiento</label>
        <input
          type="date"
          id="task-date"
          className="form-input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="task-priority">Prioridad</label>
        <select
          id="task-priority"
          className="form-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>
      </div>

      {taskToEdit && (
        <div className="form-group">
          <label className="form-label" htmlFor="task-status">Estado</label>
          <select
            id="task-status"
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="pendiente">Pendiente</option>
            <option value="en progreso">En Progreso</option>
            <option value="completada">Completada</option>
          </select>
        </div>
      )}

      <div className="d-flex gap-2 mt-4" style={{ justifyContent: 'flex-end' }}>
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            id="btn-cancel-task"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary"
          id="btn-submit-task"
        >
          {taskToEdit ? 'Guardar Cambios' : 'Crear Tarea'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
