import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, clearError } from '../../redux/authSlice';
import { login } from '../../services/authService';
import './LoginModal.css';

const LoginModal = ({ show, handleClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [validated, setValidated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      handleClose();
    }
    // Clear errors when the modal is opened or user changes
    if (show) {
        dispatch(clearError());
    }
  }, [user, show, handleClose, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    dispatch(loginStart());
    try {
      const userData = {
        email: formData.email,
        password: formData.password,
      };
      const response = await login(userData);
      dispatch(loginSuccess(response));
      handleClose();
    } catch (error) {
      dispatch(loginFailure(error.toString()));
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      {/* The Modal.Header is removed to match the LoginPage's card layout */}
      <Modal.Body className="p-4 p-md-5 position-relative">
        {/* A custom close button is added to the top right corner */}
        <Button 
            variant="close" 
            aria-label="Close"
            onClick={handleClose}
            className="position-absolute top-0 end-0 m-3"
        />

        {/* The title and subtitle now match the LoginPage */}
        <h2 className="text-center mb-4 fw-bold">Welcome Back!</h2>
        <p className="text-center text-muted mb-4">Please login to continue to BiteLO</p>
        
        {error && (
          <Alert variant="danger" onClose={() => dispatch(clearError())} dismissible>
            {error}
          </Alert>
        )}
        
        {/* The form structure is identical to LoginPage */}
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label>Email Address</Form.Label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-envelope"></i>
              </span>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="border-start-0"
              />
            </div>
            <Form.Control.Feedback type="invalid">
              Please provide a valid email.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <i className="bi bi-lock"></i>
              </span>
              <Form.Control
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
                className="border-start-0 border-end-0"
              />
              <Button 
                variant="light" 
                className="border border-start-0" 
                onClick={togglePasswordVisibility}
              >
                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
              </Button>
            </div>
            <Form.Control.Feedback type="invalid">
              Please enter your password.
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <Form.Check 
              type="checkbox" 
              id="rememberMeModal"
              label="Remember me" 
            />
            <Link to="/forgot-password" onClick={handleClose} className="text-decoration-none">Forgot Password?</Link>
          </div>

          <Button
            variant="primary"
            type="submit"
            className="w-100 py-2 mb-3"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </Button>
        </Form>
        
        <div className="text-center mt-4">
          <p className="mb-0">
            Don't have an account? <Link to="/signup" onClick={handleClose} className="fw-bold text-decoration-none">Sign Up</Link>
          </p>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default LoginModal;
