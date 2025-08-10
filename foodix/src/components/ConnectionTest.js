import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Badge, Spinner } from 'react-bootstrap';

const ConnectionTest = () => {
  const [backendStatus, setBackendStatus] = useState({ status: 'testing', message: 'Testing connection...' });
  const [dbStatus, setDbStatus] = useState({ status: 'testing', message: 'Testing connection...' });

  useEffect(() => {
    const testConnections = async () => {
      // Test backend connection
      try {
        const response = await axios.get('/api/test/connection');
        setBackendStatus({ 
          status: 'success', 
          message: `Connected! Server time: ${new Date(response.data.serverTime).toLocaleTimeString()}`,
          data: response.data
        });
      } catch (err) {
        setBackendStatus({ 
          status: 'error', 
          message: `Connection failed: ${err.message}` 
        });
      }

      // Test database connection
      try {
        const response = await axios.get('/api/test/database');
        setDbStatus({ 
          status: 'success', 
          message: response.data.message,
          data: response.data
        });
      } catch (err) {
        setDbStatus({ 
          status: 'error', 
          message: `Database connection failed: ${err.message}` 
        });
      }
    };

    testConnections();
    
    // Refresh connection status every 30 seconds
    const interval = setInterval(testConnections, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'success':
        return <Badge bg="success">Connected</Badge>;
      case 'error':
        return <Badge bg="danger">Failed</Badge>;
      default:
        return <Badge bg="warning">Testing <Spinner animation="border" size="sm" /></Badge>;
    }
  };

  return (
    <Card className="mb-4 border-0 shadow-sm">
      <Card.Header className="bg-dark text-white d-flex justify-content-between align-items-center">
        <span>System Status</span>
        <Badge 
          bg={backendStatus.status === 'success' && dbStatus.status === 'success' ? 'success' : 'danger'}
          className="px-3 py-2"
        >
          {backendStatus.status === 'success' && dbStatus.status === 'success' 
            ? 'All Systems Operational' 
            : 'System Issues Detected'}
        </Badge>
      </Card.Header>
      <Card.Body>
        <div className="d-flex flex-column gap-3">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="mb-0 fw-bold">Backend API</h6>
              <small className="text-muted">{backendStatus.message}</small>
            </div>
            {getStatusBadge(backendStatus.status)}
          </div>
          
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="mb-0 fw-bold">MongoDB Database</h6>
              <small className="text-muted">{dbStatus.message}</small>
            </div>
            {getStatusBadge(dbStatus.status)}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ConnectionTest; 