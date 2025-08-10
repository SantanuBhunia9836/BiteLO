import axios from 'axios';

const API_URL = 'http://localhost:5000/api/orders';

// Create new order
export const createOrder = async (orderData, token) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.post(API_URL, orderData, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to create order';
  }
};

// Get order details
export const getOrderDetails = async (id, token) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.get(`${API_URL}/${id}`, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to get order details';
  }
};

// Pay order
export const payOrder = async (orderId, paymentResult, token) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.put(`${API_URL}/${orderId}/pay`, paymentResult, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update payment status';
  }
};

// Get my orders
export const getMyOrders = async (token) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.get(`${API_URL}/myorders`, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to get orders';
  }
};

// Get all orders (admin)
export const getAllOrders = async (token) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.get(API_URL, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to get all orders';
  }
};

// Update order to delivered (admin)
export const deliverOrder = async (orderId, token) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.put(`${API_URL}/${orderId}/deliver`, {}, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update delivery status';
  }
};

// Update order status (admin)
export const updateOrderStatus = async (orderId, status, token) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.put(`${API_URL}/${orderId}/status`, { status }, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update order status';
  }
}; 