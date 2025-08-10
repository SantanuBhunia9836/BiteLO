import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="hero-section py-5 bg-dark text-white">
      <Container>
        <Row className="align-items-center py-5">
          <Col lg={6} className="mb-5 mb-lg-0">
            <h1 className="display-4 fw-bold mb-4">Delicious Food Delivered to Your Doorstep</h1>
            <p className="lead mb-4">
              Discover a wide variety of mouth-watering dishes from our menu. 
              From burgers to pizzas, salads to desserts, we have something for everyone.
            </p>
            <div className="d-flex gap-3">
              <Button as={Link} to="/menu" variant="primary" size="lg">
                Explore Menu
              </Button>
              <Button as={Link} to="/contact" variant="outline-light" size="lg">
                Contact Us
              </Button>
            </div>
          </Col>
          <Col lg={6}>
            <div className="hero-image-container text-center">
              <img 
                src="/images/image1.cb8ed7799022452091c0.png" 
                alt="Delicious Food" 
                className="img-fluid rounded-3 shadow hero-image"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Hero; 