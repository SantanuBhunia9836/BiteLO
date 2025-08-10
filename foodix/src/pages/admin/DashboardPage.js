import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Table, Badge, Alert } from 'react-bootstrap';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';

const DashboardPage = () => {
  const { user } = useSelector(state => state.auth);
  const [stats, setStats] = useState({
    userCount: 0,
    orderCount: 0,
    productCount: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useMockData, setUseMockData] = useState(false);
  
  // Mock data for the chart - in a real app, this would come from the API
  const salesData = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Apr', sales: 4000 },
    { name: 'May', sales: 7000 },
    { name: 'Jun', sales: 6000 },
    { name: 'Jul', sales: 8000 },
  ];

  // Mock data for fallback when API fails
  const mockStats = {
    userCount: 48,
    orderCount: 156,
    productCount: 64,
    totalRevenue: 12589.99,
    pendingOrders: 18,
    unreadMessages: 5,
    recentOrders: [
      { 
        _id: '1', 
        user: { name: 'John Doe' },
        totalPrice: 59.99,
        isPaid: true,
        isDelivered: false,
        status: 'processing',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      { 
        _id: '2', 
        user: { name: 'Jane Smith' },
        totalPrice: 128.50,
        isPaid: true,
        isDelivered: true,
        status: 'delivered',
        createdAt: new Date(Date.now() - 172800000).toISOString()
      },
      { 
        _id: '3', 
        user: { name: 'Bob Johnson' },
        totalPrice: 79.99,
        isPaid: false,
        isDelivered: false,
        status: 'pending',
        createdAt: new Date(Date.now() - 259200000).toISOString()
      },
      { 
        _id: '4', 
        user: { name: 'Alice Brown' },
        totalPrice: 45.75,
        isPaid: true,
        isDelivered: false,
        status: 'shipped',
        createdAt: new Date(Date.now() - 345600000).toISOString()
      },
      { 
        _id: '5', 
        user: { name: 'Chris Wilson' },
        totalPrice: 112.30,
        isPaid: false,
        isDelivered: false,
        status: 'cancelled',
        createdAt: new Date(Date.now() - 432000000).toISOString()
      },
    ]
  };
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // For development/demo purposes, use mock data for now
        setStats(mockStats);
        setLoading(false);
        setUseMockData(true);
        
        // If we have a user with a token, attempt to get real data from API
        if (user && user.token) {
          try {
            const config = {
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${user.token}`
              }
            };
            
            const response = await axios.get('/api/admin/dashboard', config);
            if (response.data) {
              setStats(response.data);
              setUseMockData(false);
            }
          } catch (apiError) {
            console.error('API error:', apiError);
            // Already using mock data, so no need to show error
          }
        }
      } catch (error) {
        console.error('Dashboard error:', error);
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, [user]);
  
  // Format date to readable format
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
  
  // Stat cards
  const statCards = [
    { title: 'Total Users', value: stats.userCount || 0, icon: 'bi-people-fill', color: '#6610f2' },
    { title: 'Total Orders', value: stats.orderCount || 0, icon: 'bi-bag-fill', color: '#fd7e14' },
    { title: 'Total Products', value: stats.productCount || 0, icon: 'bi-grid-fill', color: '#20c997' },
    { title: 'Revenue', value: `$${(stats.totalRevenue || 0).toFixed(2)}`, icon: 'bi-currency-dollar', color: '#198754' },
  ];
  
  return (
    <AdminLayout>
      <div className="admin-dashboard">
        <h1 className="mb-4">Dashboard</h1>
        
        {useMockData && (
          <Alert variant="info" className="mb-4">
            <i className="bi bi-info-circle me-2"></i>
            <strong>Demo Mode:</strong> Using sample data for demonstration purposes.
          </Alert>
        )}
        
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading dashboard data...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger">
            {error}
          </div>
        ) : (
          <>
            {/* Stat Cards */}
            <Row className="mb-4">
              {statCards.map((stat, index) => (
                <Col lg={3} sm={6} key={index} className="mb-4">
                  <Card className="stat-card h-100">
                    <Card.Body className="d-flex align-items-center">
                      <div 
                        className="stat-icon me-3" 
                        style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                      >
                        <i className={`bi ${stat.icon}`}></i>
                      </div>
                      <div>
                        <h6 className="text-muted mb-1">{stat.title}</h6>
                        <h3 className="mb-0">{stat.value}</h3>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
            
            {/* Charts Section */}
            <Row className="mb-4">
              <Col lg={8} className="mb-4">
                <Card className="h-100">
                  <Card.Header className="bg-white">
                    <h5 className="mb-0">Sales Overview</h5>
                  </Card.Header>
                  <Card.Body>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={salesData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="name" stroke="#8884d8" />
                        <YAxis stroke="#8884d8" />
                        <Tooltip />
                        <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </Card.Body>
                </Card>
              </Col>
              <Col lg={4} className="mb-4">
                <Card className="h-100">
                  <Card.Header className="bg-white">
                    <h5 className="mb-0">Order Status</h5>
                  </Card.Header>
                  <Card.Body className="d-flex flex-column">
                    <div className="mb-4">
                      <h6 className="text-muted mb-1">Pending Orders</h6>
                      <div className="d-flex align-items-center">
                        <h3 className="mb-0">{stats.pendingOrders || 0}</h3>
                        <Badge bg="warning" className="ms-2">
                          Needs Action
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Delivered</span>
                        <span>48%</span>
                      </div>
                      <div className="progress mb-3" style={{ height: '8px' }}>
                        <div className="progress-bar bg-success" style={{ width: '48%' }}></div>
                      </div>
                      
                      <div className="d-flex justify-content-between mb-2">
                        <span>Processing</span>
                        <span>32%</span>
                      </div>
                      <div className="progress mb-3" style={{ height: '8px' }}>
                        <div className="progress-bar bg-primary" style={{ width: '32%' }}></div>
                      </div>
                      
                      <div className="d-flex justify-content-between mb-2">
                        <span>Pending</span>
                        <span>14%</span>
                      </div>
                      <div className="progress mb-3" style={{ height: '8px' }}>
                        <div className="progress-bar bg-warning" style={{ width: '14%' }}></div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
            
            {/* Recent Orders Section */}
            <Card className="mb-4">
              <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Recent Orders</h5>
                <a href="/admin/orders" className="btn btn-sm btn-outline-primary">View All</a>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Payment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders && stats.recentOrders.length > 0 ? (
                      stats.recentOrders.map(order => (
                        <tr key={order._id}>
                          <td>#{order._id}</td>
                          <td>{order.user?.name || 'N/A'}</td>
                          <td>{formatDate(order.createdAt)}</td>
                          <td>${order.totalPrice.toFixed(2)}</td>
                          <td>{getStatusBadge(order.status)}</td>
                          <td>
                            {order.isPaid ? (
                              <Badge bg="success">Paid</Badge>
                            ) : (
                              <Badge bg="secondary">Unpaid</Badge>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-3">No recent orders found</td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </>
        )}
      </div>
    </AdminLayout>
  );
};

export default DashboardPage; 