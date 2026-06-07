const Navbar = ({ currentUser, onLogout }) => {
  return (
    <nav className="navbar" id="app-navbar">
      <div className="navbar-brand">
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          style={{ color: 'var(--primary)' }}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        <span style={{ color: 'var(--text-primary)', fontWeight: '800' }}>lasalletask</span>
      </div>

      {currentUser && (
        <div className="navbar-user">
          <span className="navbar-welcome">
            ¡Hola, <strong>{currentUser.name}</strong>!
          </span>
          <button 
            className="btn btn-secondary btn-sm" 
            onClick={onLogout}
            title="Cerrar sesión"
            id="btn-logout"
          >
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
