import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const AboutPage = () => {
  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">About Us</h1>
      
      <Row className="mb-5">
        <Col lg={6} className="mb-4 mb-lg-0">
          <h2 className="mb-4">Our Story</h2>
          <p>
            BiteLO was founded in 2020 with a simple mission: to deliver delicious, high-quality food to people's doorsteps. 
            What started as a small operation has grown into a beloved food delivery service trusted by thousands of customers.
          </p>
          <p>
            Our team of passionate food lovers is dedicated to providing an exceptional dining experience, 
            from the moment you place your order to the last bite of your meal.
          </p>
          <p>
            We partner with the best local restaurants and chefs to bring you a diverse menu of mouth-watering dishes, 
            all prepared with fresh ingredients and delivered promptly to your door.
          </p>
        </Col>
        <Col lg={6}>
          <img 
            src="/images/image2.8e56893aa2c3dfdefd90.png" 
            alt="Our Restaurant" 
            className="img-fluid rounded shadow"
          />
        </Col>
      </Row>
      
      <h2 className="text-center mb-4">Our Values</h2>
      <Row xs={1} md={3} className="g-4 mb-5">
        <Col>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="mb-3">
                <i className="bi bi-heart-fill fs-1 text-primary"></i>
              </div>
              <Card.Title>Passion for Food</Card.Title>
              <Card.Text>
                We love food and believe that every meal should be a delightful experience. 
                Our passion drives us to select only the best dishes for our customers.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="mb-3">
                <i className="bi bi-star-fill fs-1 text-primary"></i>
              </div>
              <Card.Title>Quality First</Card.Title>
              <Card.Text>
                We never compromise on quality. From ingredients to packaging, 
                we ensure that everything meets our high standards.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="mb-3">
                <i className="bi bi-people-fill fs-1 text-primary"></i>
              </div>
              <Card.Title>Customer Satisfaction</Card.Title>
              <Card.Text>
                Our customers are at the heart of everything we do. 
                We strive to exceed expectations and create happy food moments.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <h2 className="text-center mb-4">Our Team</h2>
      <Row xs={1} md={4} className="g-4">
        <Col>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Img variant="top" src="/images/image3.a3347c76f3ec9badb9bc.png" />
            <Card.Body className="text-center">
              <Card.Title>John Doe</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">Founder & CEO</Card.Subtitle>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Img variant="top" src="/images/image4.248b95b2c944e90b5e82.png" />
            <Card.Body className="text-center">
              <Card.Title>Jane Smith</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">Head Chef</Card.Subtitle>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Img variant="top" src="/images/image7.f30949a87ab44693a9f0.png" />
            <Card.Body className="text-center">
              <Card.Title>Mike Johnson</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">Operations Manager</Card.Subtitle>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Img variant="top" src="/images/image9.a6afbd9825547ba943cb.png" />
            <Card.Body className="text-center">
              <Card.Title>Sarah Williams</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">Customer Relations</Card.Subtitle>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutPage; 