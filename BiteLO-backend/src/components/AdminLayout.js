import React, { useState, useEffect } from 'react';
import { Container, Nav, Button } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faChartLine, 
  faBoxOpen, 
  faUsers, 
  faShoppingCart, 
  faEnvelope, 
  faSignOutAlt,
  faBars
} from '@fortawesome/free-solid-svg-icons';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  // Check authentication
  useEffect(() => {
    // For demo purposes, we're just checking if a user exists
    // In a real app, we'd check if the user is an admin
    if (!user) {
      navigate('/admin/login');
    }
  }, [user, navigate]);
  
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };
  
  const toggleMobileSidebar = () => {
    setMobileOpen(!mobileOpen);
  };
  
  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <Link to="/admin/dashboard">BiteLO Admin</Link>
        </div>
        
        <button 
          className="sidebar-toggle d-none d-md-block" 
          onClick={toggleSidebar}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>
        
        <div className="sidebar-divider"></div>
        
        <div className="sidebar-heading">Core</div>
        
        <Nav className="flex-column">
          <div className="nav-item">
            <Link 
              to="/admin/dashboard" 
              className={`nav-link ${location.pathname === '/admin/dashboard' ? 'active' : ''}`}
            >
              <FontAwesomeIcon icon={faChartLine} />
              <span className={sidebarCollapsed ? 'd-none' : ''}>Dashboard</span>
            </Link>
          </div>
        </Nav>
        
        <div className="sidebar-divider"></div>
        
        <div className="sidebar-heading">Interface</div>
        
        <Nav className="flex-column">
          <div className="nav-item">
            <Link 
              to="/admin/orders" 
              className={`nav-link ${location.pathname === '/admin/orders' ? 'active' : ''}`}
            >
              <FontAwesomeIcon icon={faShoppingCart} />
              <span className={sidebarCollapsed ? 'd-none' : ''}>Orders</span>
            </Link>
          </div>
          <div className="nav-item">
            <Link 
              to="/admin/products" 
              className={`nav-link ${location.pathname === '/admin/products' ? 'active' : ''}`}
            >
              <FontAwesomeIcon icon={faBoxOpen} />
              <span className={sidebarCollapsed ? 'd-none' : ''}>Products</span>
            </Link>
          </div>
          <div className="nav-item">
            <Link 
              to="/admin/users" 
              className={`nav-link ${location.pathname === '/admin/users' ? 'active' : ''}`}
            >
              <FontAwesomeIcon icon={faUsers} />
              <span className={sidebarCollapsed ? 'd-none' : ''}>Users</span>
            </Link>
          </div>
          <div className="nav-item">
            <Link 
              to="/admin/contacts" 
              className={`nav-link ${location.pathname === '/admin/contacts' ? 'active' : ''}`}
            >
              <FontAwesomeIcon icon={faEnvelope} />
              <span className={sidebarCollapsed ? 'd-none' : ''}>Contacts</span>
            </Link>
          </div>
        </Nav>
        
        <div className="sidebar-divider"></div>
        
        <div className="sidebar-heading">Links</div>
        
        <Nav className="flex-column">
          <div className="nav-item">
            <Link 
              to="/" 
              className="nav-link"
              target="_blank"
            >
              <FontAwesomeIcon icon={faHome} />
              <span className={sidebarCollapsed ? 'd-none' : ''}>View Site</span>
            </Link>
          </div>
          <div className="nav-item">
            <Link 
              to="/logout" 
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                // Handle logout here
                localStorage.removeItem('userInfo');
                navigate('/admin/login');
              }}
            >
              <FontAwesomeIcon icon={faSignOutAlt} />
              <span className={sidebarCollapsed ? 'd-none' : ''}>Logout</span>
            </Link>
          </div>
        </Nav>
      </div>
      
      {/* Content */}
      <div className={`admin-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Top Bar */}
        <div className="admin-topbar">
          <Button 
            variant="link" 
            className="p-0 text-dark d-md-none"
            onClick={toggleMobileSidebar}
          >
            <FontAwesomeIcon icon={faBars} size="lg" />
          </Button>
          
          <div className="d-flex align-items-center">
            {user && (
              <div className="d-flex align-items-center">
                <div className="me-2 text-end">
                  <div className="font-weight-bold">{user.name || 'Admin User'}</div>
                  <div className="text-xs text-muted">{user.email || 'admin@example.com'}</div>
                </div>
                <div 
                  className="profile-image"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#4e73df',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                  }}
                >
                  {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Main Content */}
        <div className="admin-main">
          <Container fluid>
            {children}
          </Container>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout; 