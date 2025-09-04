import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';

// Pages
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import FoodDetailPage from './pages/FoodDetailPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import CheckoutPage from './pages/CheckoutPage';
import AdminLoginPage from './pages/AdminLoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import OrdersPage from './pages/admin/OrdersPage';
import ContactsPage from './pages/admin/ContactsPage';

// Protected Route Component
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

// Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

// Layout component with navbar, footer and mobile navigation
const AppLayout = ({ children }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const location = useLocation();
  
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      {!isMobile && <Footer />}
      {isMobile && <MobileNav currentPath={location.pathname} />}
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={
            <AdminRoute>
              <DashboardPage />
            </AdminRoute>
          } />
          <Route path="/admin/orders" element={
            <AdminRoute>
              <OrdersPage />
            </AdminRoute>
          } />
          <Route path="/admin/contacts" element={
            <AdminRoute>
              <ContactsPage />
            </AdminRoute>
          } />
          
          {/* Protected routes with layout */}
          <Route path="/" element={
              <AppLayout>
                <HomePage />
              </AppLayout>
          } />
          
          <Route path="/menu" element={
              <AppLayout>
                <MenuPage />
              </AppLayout>
          } />
          
          <Route path="/food/:id" element={
              <AppLayout>
                <FoodDetailPage />
              </AppLayout>
          } />

          <Route path="/about" element={
              <AppLayout>
                <AboutPage />
              </AppLayout>
          } />
          
          <Route path="/contact" element={
              <AppLayout>
                <ContactPage />
              </AppLayout>
          } />

          <Route path="/cart" element={
            <PrivateRoute>
              <AppLayout>
                <CartPage />
              </AppLayout>
            </PrivateRoute>
          } />
          
          
          
          <Route path="/profile" element={
            <PrivateRoute>
              <AppLayout>
                <ProfilePage />
              </AppLayout>
            </PrivateRoute>
          } />
          
          <Route path="/checkout" element={
            <PrivateRoute>
              <AppLayout>
                <CheckoutPage />
              </AppLayout>
            </PrivateRoute>
          } />
          
          {/* Catch all route */}
          <Route path="*" element={
              <AppLayout>
                <NotFoundPage />
              </AppLayout>
          } />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
