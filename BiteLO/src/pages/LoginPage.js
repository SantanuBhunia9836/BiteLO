import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card, Image } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, clearError } from '../redux/authSlice';
import { login } from '../services/authService';
import ConnectionTest from '../components/ConnectionTest';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [validated, setValidated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading, error, user } = useSelector((state) => state.auth);

  // Get redirect path from location state or default to home
  const redirect = location.state?.from || '/';

  useEffect(() => {
    // If user is already logged in, redirect
    if (user) {
      navigate(redirect);
    }
    
    // Clear any previous errors when component mounts
    dispatch(clearError());
    
    // Add a class to the body for full-page styling
    document.body.classList.add('login-page-body');
    
    return () => {
      // Clean up when component unmounts
      document.body.classList.remove('login-page-body');
    };
  }, [user, navigate, redirect, dispatch]);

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

    // Form validation
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    // Dispatch login action
    dispatch(loginStart());

    try {
      const userData = {
        email: formData.email,
        password: formData.password,
      };

      const response = await login(userData);
      dispatch(loginSuccess(response));
      navigate(redirect);
    } catch (error) {
      dispatch(loginFailure(error.toString()));
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page">
      <div className="login-background"></div>
      <Container fluid className="login-container">
        <Row className="vh-100">
          <Col md={6} className="d-none d-md-flex align-items-center justify-content-center p-5 left-panel">
            <div className="text-center text-white">
              <div className="mb-4">
                <Image 
                  src="/images/logo-white.png" 
                  alt="BiteLO Logo" 
                  className="img-fluid mb-4" 
                  style={{ maxWidth: '150px' }} 
                />
                <h1 className="display-4 fw-bold mb-4">BiteLO</h1>
                <p className="lead mb-5">Delicious food delivered to your doorstep</p>
              </div>
              
              <div className="features">
                <div className="feature-item mb-4">
                  <i className="bi bi-clock fs-1 mb-3"></i>
                  <h5>Fast Delivery</h5>
                  <p>Get your food delivered in under 30 minutes</p>
                </div>
                
                <div className="feature-item mb-4">
                  <i className="bi bi-star fs-1 mb-3"></i>
                  <h5>Top Rated</h5>
                  <p>Enjoy meals from the best restaurants in town</p>
                </div>
                
                <div className="feature-item">
                  <i className="bi bi-shield-check fs-1 mb-3"></i>
                  <h5>Secure Ordering</h5>
                  <p>Your data is always protected with us</p>
                </div>
              </div>
            </div>
          </Col>
          
          <Col md={6} className="d-flex align-items-center justify-content-center p-4 right-panel">
            <div className="login-form-container">
              <ConnectionTest />
              
              <Card className="border-0 shadow-lg">
                <Card.Body className="p-5">
                  <h2 className="text-center mb-4 fw-bold">Welcome Back!</h2>
                  <p className="text-center text-muted mb-4">Please login to continue to BiteLO</p>
                  
                  {error && (
                    <Alert variant="danger" onClose={() => dispatch(clearError())} dismissible>
                      {error}
                    </Alert>
                  )}
                  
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
                        id="rememberMe" 
                        label="Remember me" 
                      />
                      <Link to="/forgot-password" className="text-decoration-none">Forgot Password?</Link>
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
                      Don't have an account? <Link to="/signup" className="fw-bold text-decoration-none">Sign Up</Link>
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage; 