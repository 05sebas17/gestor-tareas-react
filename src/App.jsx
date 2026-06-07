import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const sessionUser = localStorage.getItem('gestor_tareas_current_user');
    if (sessionUser) {
      try {
        return JSON.parse(sessionUser);
      } catch (err) {
        console.error('Error parsing session user:', err);
        localStorage.removeItem('gestor_tareas_current_user');
      }
    }
    return null;
  });

  const [currentView, setCurrentView] = useState(() => {
    const sessionUser = localStorage.getItem('gestor_tareas_current_user');
    return sessionUser ? 'dashboard' : 'login';
  });

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('gestor_tareas_current_user');
    setCurrentUser(null);
    setCurrentView('login');
  };

  const handleRegisterSuccess = () => {
    setCurrentView('login');
  };

  const handleNavigateToRegister = () => {
    setCurrentView('register');
  };

  const handleNavigateToLogin = () => {
    setCurrentView('login');
  };

  switch (currentView) {
    case 'dashboard':
      return (
        <Dashboard 
          currentUser={currentUser} 
          onLogout={handleLogout} 
        />
      );
    case 'register':
      return (
        <Register 
          onRegisterSuccess={handleRegisterSuccess} 
          onNavigateToLogin={handleNavigateToLogin} 
        />
      );
    case 'login':
    default:
      return (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          onNavigateToRegister={handleNavigateToRegister} 
        />
      );
  }
}

export default App;
