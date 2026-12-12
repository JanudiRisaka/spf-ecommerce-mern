import { requestErrorMessage } from '@/lib/requestErrorMessage';
import { apiUrl } from '@/lib/api';
// client/src/api/authApi.ts
import axios from 'axios';
import { User } from '@/types';

const API_URL = apiUrl('/api/v1/auth');

// --- Interfaces for data shapes ---
interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

export const registerUser = async (userData: RegisterData): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    throw new Error(requestErrorMessage(error, 'Unable to create your account right now. Please try again.'));
  }
};

export const loginUser = async (credentials: LoginData): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(requestErrorMessage(error, 'Unable to sign in right now. Please try again.'));
  }
};