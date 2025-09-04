import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const FoodCard = ({ food }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    dispatch(addToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      quantity: 1
    }));
  };

  return (
    <Link to={`/food/${food.id}`} className="text-decoration-none d-block mb-4">
      <Card className="food-card h-100 border-0 shadow-sm">
        <div className="food-image-container">
          <Card.Img 
            variant="top" 
            src={food.image} 
            alt={food.name} 
            className="food-image"
            style={{ height: '180px', objectFit: 'cover' }}
            loading="lazy"
          />
          {food.popular && (
            <Badge 
              bg="danger" 
              pill 
              className="position-absolute top-0 end-0 m-2 px-3 py-2"
            >
              Popular
            </Badge>
          )}
        </div>
        <Card.Body className="d-flex flex-column">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Card.Title className="h6 mb-0 fw-bold text-truncate">{food.name}</Card.Title>
            <Badge bg="light" text="dark" className="px-2 py-1">${food.price.toFixed(2)}</Badge>
          </div>
          <Card.Text className="text-muted mb-3 flex-grow-1" style={{ 
            display: '-webkit-box', 
            WebkitLineClamp: 2, 
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            fontSize: '14px',
            lineHeight: '1.4'
          }}>
            {food.description}
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              {[...Array(Math.floor(food.rating))].map((_, i) => (
                <i key={i} className="bi bi-star-fill text-warning me-1"></i>
              ))}
              {food.rating % 1 !== 0 && (
                <i className="bi bi-star-half text-warning me-1"></i>
              )}
              <span className="ms-1 fw-bold">{food.rating}</span>
            </div>
            <Button 
              variant="primary" 
              className="rounded-pill px-3 py-2"
              onClick={handleAddToCart}
              aria-label={`Add ${food.name} to cart`}
            >
              <i className="bi bi-cart-plus me-1"></i> Add
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Link>
  );
};

export default FoodCard; 