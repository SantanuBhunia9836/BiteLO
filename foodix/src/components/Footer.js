import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h4 className="mb-4">FOODix</h4>
            <p>Delicious food delivered to your doorstep. We offer a wide variety of cuisines to satisfy your cravings.</p>
            <div className="social-icons mt-3">
              <a href="https://facebook.com" className="text-light me-3"><i className="bi bi-facebook fs-4"></i></a>
              <a href="https://instagram.com" className="text-light me-3"><i className="bi bi-instagram fs-4"></i></a>
              <a href="https://twitter.com" className="text-light me-3"><i className="bi bi-twitter fs-4"></i></a>
              <a href="https://youtube.com" className="text-light"><i className="bi bi-youtube fs-4"></i></a>
            </div>
          </Col>
          <Col md={3} className="mb-4 mb-md-0">
            <h5 className="mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-light text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/menu" className="text-light text-decoration-none">Menu</Link></li>
              <li className="mb-2"><Link to="/about" className="text-light text-decoration-none">About Us</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-light text-decoration-none">Contact</Link></li>
            </ul>
          </Col>
          <Col md={2} className="mb-4 mb-md-0">
            <h5 className="mb-4">Categories</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/menu?category=burgers" className="text-light text-decoration-none">Burgers</Link></li>
              <li className="mb-2"><Link to="/menu?category=pizza" className="text-light text-decoration-none">Pizza</Link></li>
              <li className="mb-2"><Link to="/menu?category=desserts" className="text-light text-decoration-none">Desserts</Link></li>
              <li className="mb-2"><Link to="/menu?category=drinks" className="text-light text-decoration-none">Drinks</Link></li>
            </ul>
          </Col>
          <Col md={3}>
            <h5 className="mb-4">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><i className="bi bi-geo-alt me-2"></i> 123 Food Street, Foodville</li>
              <li className="mb-2"><i className="bi bi-telephone me-2"></i> (123) 456-7890</li>
              <li className="mb-2"><i className="bi bi-envelope me-2"></i> info@foodix.com</li>
              <li className="mb-2"><i className="bi bi-clock me-2"></i> Mon-Sun: 10:00 AM - 10:00 PM</li>
            </ul>
          </Col>
        </Row>
        <hr className="my-4" />
        <Row>
          <Col className="text-center">
            <p className="mb-0">&copy; {new Date().getFullYear()} FOODix. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer; 