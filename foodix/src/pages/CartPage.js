import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { clearCart } from '../redux/cartSlice';

const CartPage = () => {
  const { items, totalAmount, totalCount } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart());
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <Container className="py-5 text-center">
        <div className="py-5">
          <i className="bi bi-cart-x fs-1 text-muted mb-3 d-block"></i>
          <h2>Your cart is empty</h2>
          <p className="text-muted mb-4">Looks like you haven't added any items to your cart yet.</p>
          <Button as={Link} to="/menu" variant="primary">
            Browse Menu
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="mb-4">Your Cart</h1>
      
      <Row>
        <Col lg={8}>
          <div className="cart-items mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">Cart Items ({totalCount})</h4>
              <Button variant="outline-danger" size="sm" onClick={handleClearCart}>
                <i className="bi bi-trash me-1"></i>
                Clear Cart
              </Button>
            </div>
            
            <div className="cart-items-list">
              {items.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>
          
          <div className="d-flex justify-content-between mt-4">
            <Button as={Link} to="/menu" variant="outline-secondary">
              <i className="bi bi-arrow-left me-1"></i>
              Continue Shopping
            </Button>
          </div>
        </Col>
        
        <Col lg={4}>
          <Card className="cart-summary">
            <Card.Header className="bg-white">
              <h4 className="mb-0">Order Summary</h4>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Delivery Fee:</span>
                <span>$3.99</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Tax:</span>
                <span>${(totalAmount * 0.08).toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3 fw-bold">
                <span>Total:</span>
                <span>${(totalAmount + 3.99 + (totalAmount * 0.08)).toFixed(2)}</span>
              </div>
              
              <Button 
                variant="primary" 
                className="w-100" 
                size="lg"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>
              
              <div className="mt-3 text-center">
                <small className="text-muted">
                  <i className="bi bi-shield-lock me-1"></i>
                  Secure Checkout
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartPage; 