import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Form, Row, Col, Modal } from 'react-bootstrap';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { useSelector } from 'react-redux';

const OrdersPage = () => {
  const { user } = useSelector(state => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  // Modal state for order details
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  // Status update state
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusUpdateSuccess, setStatusUpdateSuccess] = useState(false);
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        
        // Make actual API call
        const config = {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user.token}`
          }
        };
        
        const response = await axios.get('/api/admin/orders', config);
        setOrders(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Orders fetch error:', error);
        setError(error.response?.data?.message || 'Failed to load orders');
        setLoading(false);
        
        // Fallback to mock data if API fails
        setTimeout(() => {
          const mockOrders = [
            { 
              _id: '1001', 
              user: { name: 'John Doe', email: 'john@example.com' },
              totalPrice: 59.99,
              isPaid: true,
              isDelivered: false,
              status: 'processing',
              createdAt: new Date(Date.now() - 86400000).toISOString(),
              items: [
                { name: 'Burger', price: 9.99, quantity: 2 },
                { name: 'Fries', price: 4.99, quantity: 1 },
                { name: 'Soda', price: 2.99, quantity: 2 }
              ],
              shippingAddress: {
                address: '123 Main St',
                city: 'New York',
                postalCode: '10001',
                country: 'USA'
              },
              paymentMethod: 'Credit Card'
            },
            { 
              _id: '1002', 
              user: { name: 'Jane Smith', email: 'jane@example.com' },
              totalPrice: 128.50,
              isPaid: true,
              isDelivered: true,
              status: 'delivered',
              createdAt: new Date(Date.now() - 172800000).toISOString(),
              items: [
                { name: 'Pizza', price: 14.99, quantity: 2 },
                { name: 'Wings', price: 8.99, quantity: 1 },
                { name: 'Soda', price: 2.99, quantity: 2 }
              ],
              shippingAddress: {
                address: '456 Oak St',
                city: 'Boston',
                postalCode: '02108',
                country: 'USA'
              },
              paymentMethod: 'PayPal'
            },
            { 
              _id: '1003', 
              user: { name: 'Bob Johnson', email: 'bob@example.com' },
              totalPrice: 79.99,
              isPaid: false,
              isDelivered: false,
              status: 'pending',
              createdAt: new Date(Date.now() - 259200000).toISOString(),
              items: [
                { name: 'Steak', price: 24.99, quantity: 2 },
                { name: 'Salad', price: 6.99, quantity: 1 },
                { name: 'Soda', price: 2.99, quantity: 1 }
              ],
              shippingAddress: {
                address: '789 Pine St',
                city: 'Chicago',
                postalCode: '60007',
                country: 'USA'
              },
              paymentMethod: 'Cash on Delivery'
            },
            { 
              _id: '1004', 
              user: { name: 'Alice Brown', email: 'alice@example.com' },
              totalPrice: 45.75,
              isPaid: true,
              isDelivered: false,
              status: 'shipped',
              createdAt: new Date(Date.now() - 345600000).toISOString(),
              items: [
                { name: 'Pasta', price: 12.99, quantity: 2 },
                { name: 'Garlic Bread', price: 4.99, quantity: 1 },
                { name: 'Soda', price: 2.99, quantity: 1 }
              ],
              shippingAddress: {
                address: '101 Maple St',
                city: 'San Francisco',
                postalCode: '94016',
                country: 'USA'
              },
              paymentMethod: 'Credit Card'
            },
            { 
              _id: '1005', 
              user: { name: 'Chris Wilson', email: 'chris@example.com' },
              totalPrice: 112.30,
              isPaid: false,
              isDelivered: false,
              status: 'cancelled',
              createdAt: new Date(Date.now() - 432000000).toISOString(),
              items: [
                { name: 'Sushi Platter', price: 29.99, quantity: 2 },
                { name: 'Miso Soup', price: 2.99, quantity: 2 },
                { name: 'Green Tea', price: 1.99, quantity: 2 }
              ],
              shippingAddress: {
                address: '202 Cedar St',
                city: 'Seattle',
                postalCode: '98101',
                country: 'USA'
              },
              paymentMethod: 'Cash on Delivery'
            }
          ];
          setOrders(mockOrders);
          setLoading(false);
        }, 1000);
      }
    };
    
    if (user && user.token) {
      fetchOrders();
    }
  }, [user]);
  
  // Filter orders
  const filteredOrders = orders.filter(order => {
    // Filter by status
    if (filter !== 'all' && order.status !== filter) {
      return false;
    }
    
    // Search by order ID or customer name
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return (
        order._id.toLowerCase().includes(search) ||
        (order.user?.name?.toLowerCase().includes(search) || false) ||
        (order.user?.email?.toLowerCase().includes(search) || false)
      );
    }
    
    return true;
  });
  
  // Sort orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'highest':
        return b.totalPrice - a.totalPrice;
      case 'lowest':
        return a.totalPrice - b.totalPrice;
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
      'pending': { variant: 'warning', class: 'status-pending' },
      'processing': { variant: 'primary', class: 'status-processing' },
      'shipped': { variant: 'info', class: 'status-shipped' },
      'delivered': { variant: 'success', class: 'status-delivered' },
      'cancelled': { variant: 'danger', class: 'status-cancelled' }
    };
    
    const statusInfo = statusMap[status] || { variant: 'secondary', class: '' };
    
    return (
      <Badge bg={statusInfo.variant} className={`status-badge ${statusInfo.class}`}>
        {status}
      </Badge>
    );
  };
  
  // View order details
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };
  
  // Update order status
  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      setUpdatingStatus(true);
      
      // Make actual API call
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        }
      };
      
      await axios.put(`/api/admin/orders/${orderId}/status`, { status: newStatus }, config);
      
      // Update orders state
      setOrders(orders.map(order => 
        order._id === orderId 
          ? { ...order, status: newStatus } 
          : order
      ));
      
      setStatusUpdateSuccess(true);
      setTimeout(() => setStatusUpdateSuccess(false), 3000);
      setUpdatingStatus(false);
      
    } catch (error) {
      console.error('Status update error:', error);
      setError(error.response?.data?.message || 'Failed to update order status');
      setUpdatingStatus(false);
    }
  };
  
  return (
    <AdminLayout>
      <div className="admin-orders">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Orders</h1>
          
          {statusUpdateSuccess && (
            <div className="alert alert-success mb-0 py-2 px-3">
              Order status updated successfully!
            </div>
          )}
        </div>
        
        {/* Filters */}
        <Card className="mb-4">
          <Card.Body>
            <Row className="align-items-center">
              <Col md={4} className="mb-3 mb-md-0">
                <Form.Control
                  type="search"
                  placeholder="Search orders by ID or customer"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Col>
              <Col md={3} className="mb-3 mb-md-0">
                <Form.Select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Orders</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </Form.Select>
              </Col>
              <Col md={3} className="mb-3 mb-md-0">
                <Form.Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="highest">Highest Amount</option>
                  <option value="lowest">Lowest Amount</option>
                </Form.Select>
              </Col>
              <Col md={2} className="text-md-end">
                <div className="text-muted">
                  {filteredOrders.length} order(s)
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>
        
        {/* Orders Table */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading orders...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger">
            {error}
          </div>
        ) : sortedOrders.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-inbox fs-1 text-muted"></i>
            <p className="mt-3">No orders found matching your criteria.</p>
          </div>
        ) : (
          <Card className="admin-table">
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedOrders.map(order => (
                    <tr key={order._id}>
                      <td>#{order._id}</td>
                      <td>{order.user?.name || 'N/A'}</td>
                      <td>{formatDate(order.createdAt)}</td>
                      <td>${order.totalPrice.toFixed(2)}</td>
                      <td>
                        {order.isPaid ? (
                          <Badge bg="success">Paid</Badge>
                        ) : (
                          <Badge bg="secondary">Unpaid</Badge>
                        )}
                      </td>
                      <td>{getStatusBadge(order.status)}</td>
                      <td>
                        <Button 
                          variant="outline-primary" 
                          size="sm" 
                          onClick={() => handleViewOrder(order)}
                          className="me-1"
                        >
                          <i className="bi bi-eye"></i>
                        </Button>
                        <Button variant="outline-secondary" size="sm">
                          <i className="bi bi-printer"></i>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        )}
        
        {/* Order Details Modal */}
        <Modal 
          show={showOrderDetails} 
          onHide={() => setShowOrderDetails(false)}
          size="lg"
        >
          {selectedOrder && (
            <>
              <Modal.Header closeButton>
                <Modal.Title>Order #{selectedOrder._id}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Row className="mb-4">
                  <Col md={6}>
                    <h5>Customer Information</h5>
                    <p className="mb-1"><strong>Name:</strong> {selectedOrder.user?.name || 'N/A'}</p>
                    <p className="mb-1"><strong>Email:</strong> {selectedOrder.user?.email || 'N/A'}</p>
                    <p className="mb-0"><strong>Order Date:</strong> {formatDate(selectedOrder.createdAt)}</p>
                  </Col>
                  <Col md={6}>
                    <h5>Shipping Address</h5>
                    <p className="mb-1">{selectedOrder.shippingAddress?.address || 'N/A'}</p>
                    <p className="mb-1">
                      {selectedOrder.shippingAddress?.city || 'N/A'}, 
                      {selectedOrder.shippingAddress?.postalCode || 'N/A'}
                    </p>
                    <p className="mb-0">{selectedOrder.shippingAddress?.country || 'N/A'}</p>
                  </Col>
                </Row>
                
                <h5>Order Items</h5>
                <Table responsive striped>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th className="text-end">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items && selectedOrder.items.map((item, index) => (
                      <tr key={index}>
                        <td>{item.name}</td>
                        <td>${item.price.toFixed(2)}</td>
                        <td>{item.quantity}</td>
                        <td className="text-end">${(item.price * item.quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="3" className="text-end"><strong>Total:</strong></td>
                      <td className="text-end"><strong>${selectedOrder.totalPrice.toFixed(2)}</strong></td>
                    </tr>
                  </tfoot>
                </Table>
                
                <Row className="mt-4">
                  <Col md={6}>
                    <h5>Payment Information</h5>
                    <p className="mb-1"><strong>Method:</strong> {selectedOrder.paymentMethod}</p>
                    <p className="mb-0"><strong>Status:</strong> {selectedOrder.isPaid ? 'Paid' : 'Not Paid'}</p>
                  </Col>
                  <Col md={6}>
                    <h5>Order Status</h5>
                    <div className="d-flex align-items-center mb-3">
                      <div className="me-3">
                        {getStatusBadge(selectedOrder.status)}
                      </div>
                      <Form.Select 
                        size="sm"
                        style={{ width: 'auto' }}
                        value={selectedOrder.status}
                        onChange={(e) => handleUpdateStatus(selectedOrder._id, e.target.value)}
                        disabled={updatingStatus}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </Form.Select>
                      {updatingStatus && (
                        <div className="spinner-border spinner-border-sm ms-2" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      )}
                    </div>
                    <p className="text-muted small">
                      <i className="bi bi-info-circle me-1"></i>
                      Changing status to "Delivered" will automatically mark Cash on Delivery orders as paid.
                    </p>
                  </Col>
                </Row>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="outline-secondary" onClick={() => setShowOrderDetails(false)}>
                  Close
                </Button>
                <Button variant="outline-primary">
                  <i className="bi bi-printer me-1"></i>
                  Print Invoice
                </Button>
              </Modal.Footer>
            </>
          )}
        </Modal>
      </div>
    </AdminLayout>
  );
};

export default OrdersPage;