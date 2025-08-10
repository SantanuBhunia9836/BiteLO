import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AdminRoute = ({ children }) => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!user) {
    // Redirect to admin login page if not logged in
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  if (!user.isAdmin) {
    // Redirect to admin login page if not an admin
    return <Navigate to="/admin/login" state={{ from: location.pathname, notAdmin: true }} replace />;
  }

  return children;
};

export default AdminRoute; 