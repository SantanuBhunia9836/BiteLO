import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ContactForm from '../components/ContactForm';
import '../styles/ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="contact-header py-5 text-center">
        <Container>
          <h1>Contact Us</h1>
          <p className="lead">We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>
        </Container>
      </div>
      
      <Container className="py-5">
        <Row>
          <Col lg={6} className="mb-5 mb-lg-0">
            <h3>Get in Touch</h3>
            <p>Whether you have a question about our offerings, need help with an order, or want to provide feedback, we're here to help!</p>
            
            <div className="contact-info">
              <div className="contact-info-item mb-4">
                <div className="contact-info-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div className="contact-info-text">
                  <h5>Location</h5>
                  <p>123 Food Street, Culinary City, FC 12345</p>
                </div>
              </div>
              
              <div className="contact-info-item mb-4">
                <div className="contact-info-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div className="contact-info-text">
                  <h5>Phone</h5>
                  <p>(123) 456-7890</p>
                </div>
              </div>
              
              <div className="contact-info-item mb-4">
                <div className="contact-info-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <div className="contact-info-text">
                  <h5>Email</h5>
                  <p>hello@BiteLO.com</p>
                </div>
              </div>
              
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="bi bi-clock-fill"></i>
                </div>
                <div className="contact-info-text">
                  <h5>Hours</h5>
                  <p>Monday - Friday: 9AM - 10PM</p>
                  <p>Saturday - Sunday: 10AM - 11PM</p>
                </div>
              </div>
            </div>
            
            <div className="social-links mt-4">
              <a href="#" className="social-link">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-link">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="social-link">
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </Col>
          
          <Col lg={6}>
            <div className="contact-form-container">
              <h3>Send a Message</h3>
              <ContactForm />
            </div>
          </Col>
        </Row>
      </Container>
      
      <div className="map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059353029!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1619531971378!5m2!1sen!2s" 
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          title="Location Map"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactPage; 