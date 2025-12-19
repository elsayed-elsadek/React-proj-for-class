import api from './api';

// Register a new user
export const registerUser = async (formData) => {
  try {
    const response = await api.post('/auth/register', formData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Login user
export const loginUser = async (formData) => {
  try {
    const response = await api.post('/auth/login', formData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
