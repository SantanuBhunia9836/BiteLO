import React, { useState } from 'react';
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Check if user is admin
  const isAdmin = user && user.isAdmin;

  // Redirect if not admin
  if (!isAdmin) {
    // Only redirect if not already on the login page
    if (location.pathname !== '/admin/login') {
      navigate('/admin/login');
      return null;
    }
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate('/admin/login');
  };

  return (
    <div className={`admin-layout ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      {/* Admin Navbar */}
      <Navbar bg="dark" variant="dark" className="admin-navbar" expand="lg">
        <Container fluid>
          <Button 
            variant="link" 
            className="navbar-toggler border-0 sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <i className="bi bi-list"></i>
          </Button>
          <Navbar.Brand as={Link} to="/admin/dashboard" className="me-auto">
            FOODix Admin
          </Navbar.Brand>
          
          <Nav className="ms-auto">
            <div className="d-flex align-items-center">
              {user && (
                <>
                  <span className="text-light me-3 d-none d-md-inline">
                    <i className="bi bi-person-circle me-1"></i>
                    {user.name}
                  </span>
                  <Button variant="outline-light" size="sm" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              )}
            </div>
          </Nav>
        </Container>
      </Navbar>

      <div className="admin-content-wrapper">
        {/* Sidebar */}
        <div className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-header">
            <h5>Menu</h5>
            <Button 
              variant="link" 
              className="sidebar-close d-lg-none" 
              onClick={() => setSidebarOpen(false)}
            >
              <i className="bi bi-x"></i>
            </Button>
          </div>
          <Nav className="flex-column">
            <Nav.Link 
              as={Link} 
              to="/admin/dashboard" 
              className={location.pathname === '/admin/dashboard' ? 'active' : ''}
            >
              <i className="bi bi-speedometer2 me-2"></i>
              Dashboard
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/admin/orders" 
              className={location.pathname === '/admin/orders' ? 'active' : ''}
            >
              <i className="bi bi-bag me-2"></i>
              Orders
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/admin/products" 
              className={location.pathname === '/admin/products' ? 'active' : ''}
            >
              <i className="bi bi-box me-2"></i>
              Products
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/admin/users" 
              className={location.pathname === '/admin/users' ? 'active' : ''}
            >
              <i className="bi bi-people me-2"></i>
              Users
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/admin/contacts" 
              className={location.pathname === '/admin/contacts' ? 'active' : ''}
            >
              <i className="bi bi-chat-dots me-2"></i>
              Messages
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/admin/settings" 
              className={location.pathname === '/admin/settings' ? 'active' : ''}
            >
              <i className="bi bi-gear me-2"></i>
              Settings
            </Nav.Link>
            <hr />
            <Nav.Link as={Link} to="/" target="_blank">
              <i className="bi bi-house me-2"></i>
              Visit Site
            </Nav.Link>
          </Nav>
        </div>

        {/* Main Content */}
        <div className="admin-main-content">
          <Container fluid className="py-4">
            {children}
          </Container>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout; 