import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import '../styles/Navbar.css';

// SVG Icons for a clean, dependency-free implementation
const ProfileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
    <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
    <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.49.402H3.31l.44 2H13.5a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.402L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l.84 4.479 9.144-.459L13.89 4H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
  </svg>
);

const Navbar = () => {
  const { totalCount } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Preserved effect for closing the mobile menu
  useEffect(() => {
    const closeMenu = (e) => {
      const navbar = document.getElementById('navbarNav');
      const toggler = document.querySelector('.navbar-toggler');
      if (navbar && navbar.classList.contains('show') && 
          !navbar.contains(e.target) && !toggler.contains(e.target)) {
        if (window.bootstrap && window.bootstrap.Collapse) {
          const bsCollapse = window.bootstrap.Collapse.getInstance(navbar) || new window.bootstrap.Collapse(navbar);
          bsCollapse.hide();
        }
      }
    };
    
    document.addEventListener('click', closeMenu);
    return () => document.removeEventListener('click', closeMenu);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="header-styled">
      <nav className="navbar navbar-expand-lg navbar-dark py-3">
        <div className="container">
          <NavLink className="navbar-brand d-flex align-items-center" to="/">
            <img 
              src="/images/logo.png"
              alt="BiteLO Logo" 
              width="45" 
              height="45" 
              className="me-2" 
              style={{ borderRadius: '50%', objectFit: 'cover' }}
            />
            <span>BiteLO</span>
          </NavLink>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" 
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end>Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/menu">Menu</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/about">About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">Contact</NavLink>
              </li>
            </ul>

            <ul className="navbar-nav align-items-center flex-row">
              <li className="nav-item">
                <NavLink className="nav-link p-2" to="/profile" title="Profile">
                  <ProfileIcon />
                </NavLink>
              </li>
              <li className="nav-item ms-2">
                <NavLink className="nav-link position-relative p-2" to="/cart" title="Cart">
                  <CartIcon />
                  {totalCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {totalCount}
                    </span>
                  )}
                </NavLink>
              </li>
              <li className="nav-item ms-3">
                 <button onClick={handleLogout} className="btn btn-logout-styled">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* SVG for the S-Curve Shape, updated to better match the image */}
      <div className="header-curve">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path fill="#ffffff" fillOpacity="1" d="M0,160L60,170.7C120,181,240,203,360,208C480,213,600,203,720,176C840,149,960,107,1080,90.7C1200,75,1320,85,1380,90.7L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
        </svg>
      </div>
    </header>
  );
};

export default Navbar;