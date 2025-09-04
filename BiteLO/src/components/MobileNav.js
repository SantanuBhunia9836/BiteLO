import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const MobileNav = ({ currentPath }) => {
  const { totalCount } = useSelector(state => state.cart);
  
  return (
    <div className="mobile-bottom-nav">
      <Link to="/" className={currentPath === '/' ? 'active' : ''}>
        <i className="bi bi-house-door-fill"></i>
        <span>Home</span>
      </Link>
      <Link to="/menu" className={currentPath === '/menu' ? 'active' : ''}>
        <i className="bi bi-grid-fill"></i>
        <span>Menu</span>
      </Link>
      <Link to="/cart" className={currentPath === '/cart' ? 'active' : ''}>
        <div className="position-relative">
          <i className="bi bi-cart-fill"></i>
          {totalCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '8px', transform: 'translate(-50%, -50%)' }}>
              {totalCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </Link>
      <Link to="/profile" className={currentPath === '/profile' ? 'active' : ''}>
        <i className="bi bi-person-fill"></i>
        <span>Profile</span>
      </Link>
    </div>
  );
};

export default MobileNav; 