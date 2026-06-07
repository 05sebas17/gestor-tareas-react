import { useState } from 'react';

const Register = ({ onRegisterSuccess, onNavigateToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    if (password.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('gestor_tareas_users') || '[]');

    const emailExists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (emailExists) {
      setError('Ya existe un usuario registrado con este correo electrónico.');
      return;
    }

    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    users.push(newUser);
    localStorage.setItem('gestor_tareas_users', JSON.stringify(users));

    localStorage.setItem('gestor_tareas_reg_success', 'Registro exitoso. ¡Inicia sesión con tus credenciales!');

    onRegisterSuccess();
  };

  return (
    <div className="auth-container" id="register-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>lasalletask</span>
          </div>
          <p className="auth-subtitle">Crea tu cuenta gratuita en segundos</p>
        </div>

        {error && (
          <div className="auth-alert auth-alert-error" id="register-error-alert">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} id="register-form">
          <div className="form-group">
            <label className="form-label" htmlFor="reg-name">Nombre Completo</label>
            <input
              type="text"
              id="reg-name"
              className="form-input"
              placeholder="Juan Pérez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">Correo Electrónico</label>
            <input
              type="email"
              id="reg-email"
              className="form-input"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">Contraseña</label>
            <input
              type="password"
              id="reg-password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} id="btn-register-submit">
            Registrarse
          </button>
        </form>

        <div className="auth-footer">
          <span>¿Ya tienes una cuenta? </span>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToLogin(); }} id="link-to-login">
            Inicia sesión aquí
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;
