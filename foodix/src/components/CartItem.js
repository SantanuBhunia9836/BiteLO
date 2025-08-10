import React from 'react';
import { Row, Col, Button, InputGroup, FormControl } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from '../redux/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const { id, name, price, image, quantity } = item;

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart(id));
  };

  return (
    <Row className="cart-item align-items-center py-3 border-bottom">
      <Col xs={3} md={2}>
        <img 
          src={image} 
          alt={name} 
          className="img-fluid rounded" 
          style={{ height: '80px', objectFit: 'cover' }}
        />
      </Col>
      <Col xs={9} md={4}>
        <h5 className="mb-1">{name}</h5>
        <p className="text-muted mb-0">${price.toFixed(2)}</p>
      </Col>
      <Col xs={6} md={3} className="mt-3 mt-md-0">
        <InputGroup size="sm">
          <Button 
            variant="outline-secondary" 
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
          >
            <i className="bi bi-dash"></i>
          </Button>
          <FormControl 
            value={quantity} 
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
            className="text-center"
          />
          <Button 
            variant="outline-secondary" 
            onClick={() => handleQuantityChange(quantity + 1)}
          >
            <i className="bi bi-plus"></i>
          </Button>
        </InputGroup>
      </Col>
      <Col xs={4} md={2} className="text-end mt-3 mt-md-0">
        <span className="fw-bold">${(price * quantity).toFixed(2)}</span>
      </Col>
      <Col xs={2} md={1} className="text-end mt-3 mt-md-0">
        <Button variant="link" className="text-danger p-0" onClick={handleRemove}>
          <i className="bi bi-trash"></i>
        </Button>
      </Col>
    </Row>
  );
};

export default CartItem; 