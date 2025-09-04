import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../redux/cartSlice';

const CheckoutPage = () => {
  const { items, totalAmount } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('cashOnDelivery');
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'India',
  });
  const [validated, setValidated] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Calculate order summary
  const deliveryFee = 3.99;
  const taxRate = 0.08;
  const taxAmount = totalAmount * taxRate;
  const totalOrderAmount = totalAmount + deliveryFee + taxAmount;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handlePaymentChange = (e) => {
    setPaymentMethod(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Transform cart items to the format expected by the API
      const orderItems = items.map(item => ({
        product: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      }));

      // Create order object
      const orderData = {
        items: orderItems,
        shippingAddress: {
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country
        },
        paymentMethod,
        subtotal: totalAmount,
        taxPrice: taxAmount,
        shippingPrice: deliveryFee,
        totalPrice: totalOrderAmount
      };

      // For cash on delivery, just simulate an API call
      if (paymentMethod === 'cashOnDelivery') {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Success! Clear cart and show success message
        dispatch(clearCart());
        setOrderPlaced(true);
        setIsLoading(false);
        
        // Redirect to success page after 3 seconds
        setTimeout(() => {
          navigate('/');
        }, 3000);
      } 
      // For online payment, you would integrate with a payment gateway here
      else if (paymentMethod === 'onlinePayment') {
        setError('Online payment is not fully implemented yet. Please use Cash on Delivery.');
        setIsLoading(false);
      }
    } catch (error) {
      setError('There was an error processing your order. Please try again.');
      setIsLoading(false);
    }
  };

  // If cart is empty, redirect to menu
  if (items.length === 0 && !orderPlaced) {
    return (
      <Container className="py-5 text-center">
        <div className="py-5">
          <i className="bi bi-cart-x fs-1 text-muted mb-3 d-block"></i>
          <h2>Your cart is empty</h2>
          <p className="text-muted mb-4">You need to add items to your cart before checkout.</p>
          <Button onClick={() => navigate('/menu')} variant="primary">
            Browse Menu
          </Button>
        </div>
      </Container>
    );
  }

  // If order was successfully placed
  if (orderPlaced) {
    return (
      <Container className="py-5">
        <div className="text-center py-5">
          <div className="mb-4">
            <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '5rem' }}></i>
          </div>
          <h2>Order Placed Successfully!</h2>
          <p className="text-muted">Thank you for your order. We've received your request.</p>
          <p className="mb-4">A confirmation has been sent to your email.</p>
          <Button onClick={() => navigate('/')} variant="primary">
            Return to Home
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="mb-4">Checkout</h1>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row>
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Shipping Information</h5>
              </Card.Header>
              <Card.Body>
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group controlId="fullName">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your full name.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="email">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter a valid email.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>
                
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group controlId="phone">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your phone number.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="address">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your address.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>
                
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group controlId="city">
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your city.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="postalCode">
                      <Form.Label>Postal Code</Form.Label>
                      <Form.Control
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your postal code.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="country">
                      <Form.Label>Country</Form.Label>
                      <Form.Control
                        as="select"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                      >
                        <option value="India">India</option>
                        <option value="USA">USA</option>
                        <option value="Canada">Canada</option>
                        <option value="UK">UK</option>
                        <option value="Australia">Australia</option>
                      </Form.Control>
                    </Form.Group>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
            
            <Card className="mb-4">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Payment Method</h5>
              </Card.Header>
              <Card.Body>
                <Form.Group>
                  <div className="mb-3">
                    <Form.Check
                      type="radio"
                      id="cashOnDelivery"
                      label="Cash on Delivery"
                      name="paymentMethod"
                      value="cashOnDelivery"
                      checked={paymentMethod === 'cashOnDelivery'}
                      onChange={handlePaymentChange}
                      className="mb-2"
                    />
                    <Form.Check
                      type="radio"
                      id="onlinePayment"
                      label="Online Payment (Credit/Debit Cards, UPI, etc.)"
                      name="paymentMethod"
                      value="onlinePayment"
                      checked={paymentMethod === 'onlinePayment'}
                      onChange={handlePaymentChange}
                    />
                  </div>
                  
                  {paymentMethod === 'onlinePayment' && (
                    <div className="p-3 bg-light rounded">
                      <div className="text-center">
                        <i className="bi bi-credit-card fs-1 text-muted mb-2"></i>
                        <p>Online payment options will appear here when you place the order.</p>
                      </div>
                    </div>
                  )}
                </Form.Group>
              </Card.Body>
            </Card>
          </Col>
          
          <Col lg={4}>
            <Card className="checkout-summary">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Order Summary</h5>
              </Card.Header>
              <Card.Body>
                <div className="mb-4">
                  {items.map(item => (
                    <div key={item.id} className="d-flex justify-content-between mb-2">
                      <span>
                        {item.name} <small>x{item.quantity}</small>
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery Fee:</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax:</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3 fw-bold">
                  <span>Total:</span>
                  <span>${totalOrderAmount.toFixed(2)}</span>
                </div>
                
                <Button 
                  variant="primary" 
                  type="submit" 
                  className="w-100" 
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Processing...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </Button>
                
                <div className="mt-3 text-center">
                  <small className="text-muted d-block mb-2">
                    <i className="bi bi-shield-lock me-1"></i>
                    Secure Checkout
                  </small>
                  <small className="text-muted">
                    By placing an order, you agree to our <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default CheckoutPage; 