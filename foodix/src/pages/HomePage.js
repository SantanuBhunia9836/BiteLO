import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import FoodCard from '../components/FoodCard';
import { getPopularFoodItems } from '../services/foodData';

const HomePage = () => {
  const popularItems = getPopularFoodItems();

  return (
    <div className="home-page">
      <Hero />
      
      {/* Quick Access Section */}
      <Container className="my-4">
        <div className="quick-access-grid">
          <Link to="/menu" className="quick-access-item">
            <div className="quick-access-icon">
              <i className="bi bi-grid-fill"></i>
            </div>
            <span>Full Menu</span>
          </Link>
          <Link to="/menu?category=pizza" className="quick-access-item">
            <div className="quick-access-icon">
              <i className="bi bi-circle-fill"></i>
            </div>
            <span>Pizza</span>
          </Link>
          <Link to="/menu?category=burgers" className="quick-access-item">
            <div className="quick-access-icon">
              <i className="bi bi-archive-fill"></i>
            </div>
            <span>Burgers</span>
          </Link>
          <Link to="/menu?category=drinks" className="quick-access-item">
            <div className="quick-access-icon">
              <i className="bi bi-cup-straw"></i>
            </div>
            <span>Drinks</span>
          </Link>
        </div>
      </Container>
      
      <Container className="py-5">
        <Row className="mb-4 align-items-center">
          <Col>
            <h2 className="mb-0">Popular Items</h2>
          </Col>
          <Col xs="auto">
            <Link to="/menu" className="btn btn-outline-primary">View All</Link>
          </Col>
        </Row>
        
        <Row className="g-4">
          {popularItems.slice(0, 6).map(item => (
            <Col key={item.id} sm={6} lg={4}>
              <FoodCard food={item} />
            </Col>
          ))}
        </Row>
      </Container>

      <section className="features py-5">
        <h2 className="section-title text-center mb-5">Why Choose Us</h2>
        <Row xs={1} md={3} className="g-4">
          <Col>
            <Card className="h-100 text-center border-0 shadow-sm p-3">
              <div className="feature-icon mb-3 mx-auto">
                <i className="bi bi-truck fs-1 text-primary"></i>
              </div>
              <Card.Body>
                <Card.Title>Fast Delivery</Card.Title>
                <Card.Text>
                  We deliver your food as quickly as possible to ensure it arrives hot and fresh.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100 text-center border-0 shadow-sm p-3">
              <div className="feature-icon mb-3 mx-auto">
                <i className="bi bi-award fs-1 text-primary"></i>
              </div>
              <Card.Body>
                <Card.Title>Quality Food</Card.Title>
                <Card.Text>
                  We use only the freshest ingredients to prepare our delicious meals.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100 text-center border-0 shadow-sm p-3">
              <div className="feature-icon mb-3 mx-auto">
                <i className="bi bi-wallet2 fs-1 text-primary"></i>
              </div>
              <Card.Body>
                <Card.Title>Best Prices</Card.Title>
                <Card.Text>
                  Enjoy high-quality food at affordable prices with regular discounts and offers.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="app-download py-5">
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <img 
              src="/images/image5.7f82f5f5ca391983b37c.png" 
              alt="Mobile App" 
              className="img-fluid rounded"
            />
          </Col>
          <Col md={6}>
            <h2 className="section-title mb-4">Download Our Mobile App</h2>
            <p className="mb-4">
              Get the best food delivery experience with our mobile app. Order food, track your delivery, and get exclusive offers.
            </p>
            <div className="d-flex gap-3">
              <a href="https://apps.apple.com" className="btn btn-dark">
                <i className="bi bi-apple me-2"></i>
                App Store
              </a>
              <a href="https://play.google.com" className="btn btn-dark">
                <i className="bi bi-google-play me-2"></i>
                Google Play
              </a>
            </div>
          </Col>
        </Row>
      </section>
    </div>
  );
};

export default HomePage; 