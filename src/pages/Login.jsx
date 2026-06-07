import { useState } from 'react';

const Login = ({ onLoginSuccess, onNavigateToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(() => {
    const regSuccess = localStorage.getItem('gestor_tareas_reg_success');
    if (regSuccess) {
      localStorage.removeItem('gestor_tareas_reg_success');
      return regSuccess;
    }
    return '';
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!email.trim() || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('gestor_tareas_users') || '[]');

    const user = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!user) {
      setError('Correo electrónico o contraseña incorrectos.');
      return;
    }

    localStorage.setItem('gestor_tareas_current_user', JSON.stringify(user));

    onLoginSuccess(user);
  };

  return (
    <div className="auth-container" id="login-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>lasalletask</span>
          </div>
          <p className="auth-subtitle">Organiza y gestiona tus tareas diarias</p>
        </div>

        {error && (
          <div className="auth-alert auth-alert-error" id="login-error-alert">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="auth-alert auth-alert-success" id="login-success-alert">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} id="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">Correo Electrónico</label>
            <input
              type="email"
              id="login-email"
              className="form-input"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Contraseña</label>
            <input
              type="password"
              id="login-password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} id="btn-login-submit">
            Iniciar Sesión
          </button>
        </form>

        <div className="auth-footer">
          <span>¿No tienes una cuenta? </span>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToRegister(); }} id="link-to-register">
            Regístrate aquí
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
