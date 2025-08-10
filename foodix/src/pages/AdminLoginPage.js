import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { loginStart, loginSuccess, loginFailure } from '../redux/authSlice';
import axios from 'axios';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, error, isLoading } = useSelector(state => state.auth);
  
  // Check if redirected from a protected admin route with a notAdmin flag
  const notAdmin = location.state?.notAdmin;
  const from = location.state?.from || '/admin/dashboard';
  
  useEffect(() => {
    // Display error for users without admin privileges
    if (notAdmin) {
      setErrorMessage('You do not have admin privileges');
    }
    
    // If user is already logged in and is admin, redirect to admin dashboard or previous page
    if (user && user.isAdmin) {
      navigate(from);
    }
    // If user is logged in but not admin, show error
    else if (user && !user.isAdmin) {
      setErrorMessage('You do not have admin privileges');
    }
  }, [user, navigate, from, notAdmin]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    
    try {
      dispatch(loginStart());
      
      // Make API call to login endpoint with email and password
      const response = await axios.post('/api/auth/login', { email, password });
      
      // Check if response has user data
      if (response.data && response.data.success) {
        const userData = response.data.data;
        
        // Verify if user is admin
        if (userData.isAdmin) {
          dispatch(loginSuccess(userData));
          navigate(from);
        } else {
          throw new Error('You do not have admin privileges');
        }
      } else {
        throw new Error('Login failed');
      }
    } catch (err) {
      dispatch(loginFailure(err.message || 'Login failed'));
      setErrorMessage(err.message || 'Login failed');
    }
  };
  
  return (
    <Container className="py-5 mt-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-primary text-white text-center py-3">
              <h2 className="h4 mb-0">Admin Login</h2>
            </Card.Header>
            
            <Card.Body className="p-4">
              {errorMessage && (
                <Alert variant="danger">{errorMessage}</Alert>
              )}
              
              {error && (
                <Alert variant="danger">{error}</Alert>
              )}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter admin email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>
                
                <Form.Group className="mb-4" controlId="password">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>
                
                <Button
                  variant="primary"
                  type="submit"
                  disabled={isLoading}
                  className="w-100 py-2"
                >
                  {isLoading ? 'Logging in...' : 'Login to Admin Panel'}
                </Button>
              </Form>
              
              <div className="text-center mt-4">
                <p className="text-muted mb-0">
                  <small>Admin access is restricted to authorized personnel only.</small>
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminLoginPage; 