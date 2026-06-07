import { useState } from 'react';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskFilter from '../components/TaskFilter';
import TaskList from '../components/TaskList';

const Dashboard = ({ currentUser, onLogout }) => {
  const [allTasks, setAllTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('gestor_tareas_tasks') || '[]');
    } catch (err) {
      console.error('Error reading tasks from localStorage:', err);
      return [];
    }
  });
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  const saveTasks = (updatedTasks) => {
    setAllTasks(updatedTasks);
    localStorage.setItem('gestor_tareas_tasks', JSON.stringify(updatedTasks));
  };

  const handleCreateTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      userEmail: currentUser.email,
      title: taskData.title,
      description: taskData.description,
      dueDate: taskData.dueDate,
      priority: taskData.priority,
      status: 'pendiente',
      createdAt: new Date().toISOString(),
    };

    const updatedTasks = [newTask, ...allTasks];
    saveTasks(updatedTasks);
  };

  const handleUpdateTask = (taskData) => {
    const updatedTasks = allTasks.map((task) => {
      if (task.id === taskToEdit.id) {
        return {
          ...task,
          title: taskData.title,
          description: taskData.description,
          dueDate: taskData.dueDate,
          priority: taskData.priority,
          status: taskData.status,
        };
      }
      return task;
    });

    saveTasks(updatedTasks);
    setIsEditModalOpen(false);
    setTaskToEdit(null);
  };

  const handleDeleteTask = (taskId) => {
    const updatedTasks = allTasks.filter((task) => task.id !== taskId);
    saveTasks(updatedTasks);
  };

  const handleStatusChange = (taskId, newStatus) => {
    const updatedTasks = allTasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, status: newStatus };
      }
      return task;
    });
    saveTasks(updatedTasks);
  };

  const handleOpenEditModal = (task) => {
    setTaskToEdit(task);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setTaskToEdit(null);
  };

  const userTasks = allTasks.filter((task) => task.userEmail === currentUser.email);

  const filteredTasks = userTasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="app-layout" id="dashboard-page">
      <Navbar currentUser={currentUser} onLogout={onLogout} />

      <div className="dashboard-container">
        <aside className="dashboard-sidebar">
          <div className="sidebar-card">
            <h2 className="sidebar-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Nueva Tarea</span>
            </h2>
            <TaskForm onSubmit={handleCreateTask} />
          </div>
        </aside>

        <main className="dashboard-main">
          <div style={{ marginBottom: '8px' }}>
            <h1 style={{ fontSize: '2rem', margin: '0 0 4px 0' }}>Tablero de Tareas</h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Gestiona, filtra y organiza tus actividades pendientes.
            </p>
          </div>

          <TaskFilter
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            viewMode={viewMode}
            setViewMode={setViewMode}
          />

          <TaskList
            tasks={filteredTasks}
            viewMode={viewMode}
            onDelete={handleDeleteTask}
            onEdit={handleOpenEditModal}
            onStatusChange={handleStatusChange}
          />
        </main>
      </div>

      {isEditModalOpen && (
        <div className="modal-overlay" onClick={handleCloseEditModal} id="edit-task-modal">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                <span>Editar Tarea</span>
              </h3>
              <button className="btn-icon" onClick={handleCloseEditModal} title="Cerrar modal">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <TaskForm
                key={taskToEdit ? taskToEdit.id : 'edit'}
                taskToEdit={taskToEdit}
                onSubmit={handleUpdateTask}
                onCancel={handleCloseEditModal}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
