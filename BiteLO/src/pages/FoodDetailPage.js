import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form, Badge } from 'react-bootstrap';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getFoodItemById, getFoodItemsByCategory } from '../services/foodData';
import { addToCart } from '../redux/cartSlice';
import FoodCard from '../components/FoodCard';

const FoodDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [relatedItems, setRelatedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foodItem = getFoodItemById(id);
    
    if (foodItem) {
      setFood(foodItem);
      setLoading(false);
      
      // Get related items from the same category
      const related = getFoodItemsByCategory(foodItem.category)
        .filter(item => item.id !== foodItem.id)
        .slice(0, 3);
      
      setRelatedItems(related);
    } else {
      // Food item not found, redirect to menu page
      navigate('/menu');
    }
  }, [id, navigate]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      quantity
    }));
    
    // Show success message or notification here
    alert(`${quantity} ${food.name} added to cart!`);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Link to="/menu" className="btn btn-outline-secondary mb-4">
        <i className="bi bi-arrow-left me-2"></i>
        Back to Menu
      </Link>
      
      <Row className="mb-5">
        <Col md={6} className="mb-4 mb-md-0">
          <div className="food-detail-image">
            <img 
              src={food.image} 
              alt={food.name} 
              className="img-fluid rounded-3 shadow"
            />
          </div>
        </Col>
        
        <Col md={6}>
          <div className="food-detail-info">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <h1 className="mb-0">{food.name}</h1>
              <Badge bg="warning" text="dark" className="p-2">
                <i className="bi bi-star-fill me-1"></i>
                {food.rating}
              </Badge>
            </div>
            
            <p className="text-muted mb-4">
              Category: <Badge bg="secondary">{food.category}</Badge>
            </p>
            
            <h3 className="text-primary mb-4">${food.price.toFixed(2)}</h3>
            
            <p className="mb-4">{food.description}</p>
            
            <div className="d-flex align-items-center mb-4">
              <Form.Group className="me-3" style={{ width: '100px' }}>
                <Form.Label>Quantity</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                />
              </Form.Group>
              
              <Button 
                variant="primary" 
                size="lg" 
                onClick={handleAddToCart}
                className="flex-grow-1"
              >
                <i className="bi bi-cart-plus me-2"></i>
                Add to Cart
              </Button>
            </div>
            
            <div className="food-detail-features">
              <div className="feature-item mb-2">
                <i className="bi bi-clock me-2 text-primary"></i>
                <span>Ready in 20-30 minutes</span>
              </div>
              <div className="feature-item mb-2">
                <i className="bi bi-truck me-2 text-primary"></i>
                <span>Free delivery on orders over $30</span>
              </div>
              <div className="feature-item">
                <i className="bi bi-shield-check me-2 text-primary"></i>
                <span>Prepared with fresh ingredients</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
      
      {relatedItems.length > 0 && (
        <section className="related-items">
          <h3 className="mb-4">You might also like</h3>
          <Row xs={1} md={2} lg={3} className="g-4">
            {relatedItems.map(item => (
              <Col key={item.id}>
                <FoodCard food={item} />
              </Col>
            ))}
          </Row>
        </section>
      )}
    </Container>
  );
};

export default FoodDetailPage; 