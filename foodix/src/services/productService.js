import axios from 'axios';

const API_URL = 'http://localhost:5000/api/products';

// Get all products
export const getProducts = async (category = '', keyword = '') => {
  try {
    let url = API_URL;
    if (category || keyword) {
      url += '?';
      if (category) url += `category=${category}`;
      if (category && keyword) url += '&';
      if (keyword) url += `keyword=${keyword}`;
    }
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch products';
  }
};

// Get popular products
export const getPopularProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/popular`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch popular products';
  }
};

// Get product details
export const getProductDetails = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch product details';
  }
};

// Create product (admin)
export const createProduct = async (token) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.post(API_URL, {}, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to create product';
  }
};

// Update product (admin)
export const updateProduct = async (id, productData, token) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.put(`${API_URL}/${id}`, productData, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update product';
  }
};

// Delete product (admin)
export const deleteProduct = async (id, token) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.delete(`${API_URL}/${id}`, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to delete product';
  }
};

// Update product stock (admin)
export const updateProductStock = async (id, stockQuantity, token) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await axios.put(`${API_URL}/${id}/stock`, { stockQuantity }, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update product stock';
  }
}; 