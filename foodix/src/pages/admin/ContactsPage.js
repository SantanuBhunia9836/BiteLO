import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Form, Row, Col, Modal } from 'react-bootstrap';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { useSelector } from 'react-redux';

const ContactsPage = () => {
  const { user } = useSelector(state => state.auth);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  // Modal state for message details
  const [showMessageDetails, setShowMessageDetails] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  
  // Status update state
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusUpdateSuccess, setStatusUpdateSuccess] = useState(false);
  
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        
        // Make actual API call
        const config = {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user.token}`
          }
        };
        
        const response = await axios.get('/api/admin/contacts', config);
        setContacts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Contacts fetch error:', error);
        setError(error.response?.data?.message || 'Failed to load contacts');
        setLoading(false);
        
        // Fallback to mock data if API fails
        setTimeout(() => {
          const mockContacts = [
            { 
              _id: '1', 
              name: 'John Doe',
              email: 'john@example.com',
              subject: 'Menu Inquiry',
              message: 'Do you offer catering services for events?',
              status: 'new',
              isResolved: false,
              createdAt: new Date(Date.now() - 86400000).toISOString()
            },
            { 
              _id: '2', 
              name: 'Jane Smith',
              email: 'jane@example.com',
              subject: 'Feedback',
              message: 'I had a great experience at your restaurant last night. The food was amazing!',
              status: 'read',
              isResolved: false,
              createdAt: new Date(Date.now() - 172800000).toISOString()
            },
            { 
              _id: '3', 
              name: 'Bob Johnson',
              email: 'bob@example.com',
              subject: 'Complaint',
              message: 'My order was delivered late and the food was cold.',
              status: 'replied',
              isResolved: false,
              createdAt: new Date(Date.now() - 259200000).toISOString()
            },
            { 
              _id: '4', 
              name: 'Alice Brown',
              email: 'alice@example.com',
              subject: 'Job Application',
              message: 'I would like to apply for the chef position advertised on your website.',
              status: 'resolved',
              isResolved: true,
              createdAt: new Date(Date.now() - 345600000).toISOString()
            },
            { 
              _id: '5', 
              name: 'Chris Wilson',
              email: 'chris@example.com',
              subject: 'Reservation',
              message: 'Can I make a reservation for 6 people this Saturday at 7 PM?',
              status: 'new',
              isResolved: false,
              createdAt: new Date(Date.now() - 432000000).toISOString()
            }
          ];
          setContacts(mockContacts);
          setLoading(false);
        }, 1000);
      }
    };
    
    if (user && user.token) {
      fetchContacts();
    }
  }, [user]);
  
  // Filter contacts
  const filteredContacts = contacts.filter(contact => {
    // Filter by status
    if (filter !== 'all' && contact.status !== filter) {
      return false;
    }
    
    // Search by name, email, or subject
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return (
        contact.name.toLowerCase().includes(search) ||
        contact.email.toLowerCase().includes(search) ||
        contact.subject.toLowerCase().includes(search)
      );
    }
    
    return true;
  });
  
  // Sort contacts
  const sortedContacts = [...filteredContacts].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      default:
        return 0;
    }
  });
  
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Get status badge
  const getStatusBadge = (status) => {
    const statusMap = {
      'new': { variant: 'danger', class: 'status-new' },
      'read': { variant: 'warning', class: 'status-read' },
      'replied': { variant: 'info', class: 'status-replied' },
      'resolved': { variant: 'success', class: 'status-resolved' }
    };
    
    const statusInfo = statusMap[status] || { variant: 'secondary', class: '' };
    
    return (
      <Badge bg={statusInfo.variant} className={`status-badge ${statusInfo.class}`}>
        {status}
      </Badge>
    );
  };
  
  // View message details
  const handleViewMessage = (message) => {
    setSelectedMessage(message);
    setShowMessageDetails(true);
  };
  
  // Update message status
  const handleUpdateStatus = async (messageId, newStatus) => {
    try {
      setUpdatingStatus(true);
      
      // Make actual API call
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        }
      };
      
      await axios.put(`/api/admin/contacts/${messageId}/status`, { status: newStatus }, config);
      
      // Update contacts state
      setContacts(contacts.map(contact => 
        contact._id === messageId 
          ? { ...contact, status: newStatus, isResolved: newStatus === 'resolved' } 
          : contact
      ));
      
      setStatusUpdateSuccess(true);
      setTimeout(() => setStatusUpdateSuccess(false), 3000);
      setUpdatingStatus(false);
      
    } catch (error) {
      console.error('Status update error:', error);
      setError(error.response?.data?.message || 'Failed to update message status');
      setUpdatingStatus(false);
    }
  };
  
  return (
    <AdminLayout>
      <div className="admin-contacts">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Messages</h1>
          
          {statusUpdateSuccess && (
            <div className="alert alert-success mb-0 py-2 px-3">
              Message status updated successfully!
            </div>
          )}
        </div>
        
        {/* Filters */}
        <Card className="mb-4">
          <Card.Body>
            <Row className="align-items-center">
              <Col md={5} className="mb-3 mb-md-0">
                <Form.Control
                  type="search"
                  placeholder="Search by name, email or subject"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Col>
              <Col md={3} className="mb-3 mb-md-0">
                <Form.Select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Messages</option>
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                  <option value="resolved">Resolved</option>
                </Form.Select>
              </Col>
              <Col md={2} className="mb-3 mb-md-0">
                <Form.Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </Form.Select>
              </Col>
              <Col md={2} className="text-md-end">
                <div className="text-muted">
                  {filteredContacts.length} message(s)
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>
        
        {/* Contacts Table */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading messages...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger">
            {error}
          </div>
        ) : sortedContacts.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-inbox fs-1 text-muted"></i>
            <p className="mt-3">No messages found matching your criteria.</p>
          </div>
        ) : (
          <Card className="admin-table">
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedContacts.map(contact => (
                    <tr key={contact._id} className={contact.status === 'new' ? 'table-light fw-bold' : ''}>
                      <td>{contact.name}</td>
                      <td>{contact.email}</td>
                      <td>{contact.subject}</td>
                      <td>{formatDate(contact.createdAt)}</td>
                      <td>{getStatusBadge(contact.status)}</td>
                      <td>
                        <Button 
                          variant="outline-primary" 
                          size="sm" 
                          onClick={() => handleViewMessage(contact)}
                          className="me-1"
                        >
                          <i className="bi bi-eye"></i>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        )}
        
        {/* Message Details Modal */}
        <Modal 
          show={showMessageDetails} 
          onHide={() => setShowMessageDetails(false)}
          size="lg"
        >
          {selectedMessage && (
            <>
              <Modal.Header closeButton>
                <Modal.Title>Message from {selectedMessage.name}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Row className="mb-4">
                  <Col md={6}>
                    <p className="mb-1"><strong>From:</strong> {selectedMessage.name}</p>
                    <p className="mb-1"><strong>Email:</strong> {selectedMessage.email}</p>
                    <p className="mb-0"><strong>Date:</strong> {formatDate(selectedMessage.createdAt)}</p>
                  </Col>
                  <Col md={6} className="text-md-end">
                    <div className="mb-3">
                      {getStatusBadge(selectedMessage.status)}
                    </div>
                    <Form.Select 
                      size="sm"
                      style={{ width: 'auto', display: 'inline-block' }}
                      value={selectedMessage.status}
                      onChange={(e) => handleUpdateStatus(selectedMessage._id, e.target.value)}
                      disabled={updatingStatus}
                      className="ms-auto"
                    >
                      <option value="new">New</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                      <option value="resolved">Resolved</option>
                    </Form.Select>
                    {updatingStatus && (
                      <div className="spinner-border spinner-border-sm ms-2" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    )}
                  </Col>
                </Row>
                
                <div className="mb-4">
                  <h5>Subject</h5>
                  <p className="p-3 bg-light rounded">{selectedMessage.subject}</p>
                </div>
                
                <div>
                  <h5>Message</h5>
                  <div className="p-3 bg-light rounded" style={{ whiteSpace: 'pre-wrap' }}>
                    {selectedMessage.message}
                  </div>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="outline-secondary" onClick={() => setShowMessageDetails(false)}>
                  Close
                </Button>
                <Button 
                  variant="outline-primary"
                  onClick={() => {
                    window.location.href = `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`;
                    handleUpdateStatus(selectedMessage._id, 'replied');
                  }}
                >
                  <i className="bi bi-reply me-1"></i>
                  Reply via Email
                </Button>
              </Modal.Footer>
            </>
          )}
        </Modal>
      </div>
    </AdminLayout>
  );
};

export default ContactsPage; 