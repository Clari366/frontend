import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/auth';

export const loginUser = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/login/`, data);
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Login failed' };
  }
};

export const signupUser = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/signup/`, data);
    return response.data;
  } catch (error) {
    console.error('Signup error:', error);
    return { success: false, message: 'Signup failed' };
  }
};
