import apiClient from './client';
import { User } from '../types';

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  user: User;
  token: string;
}

export const login = async (email: string, password: string): Promise<User> => {
  const response = await apiClient.post<LoginResponse>('/auth/login', { email, password });
  const { user, token } = response.data;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  return user;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const fetchCurrentUser = async (): Promise<User> => {
  const response = await apiClient.get<User>('/auth/me');
  localStorage.setItem('user', JSON.stringify(response.data));
  return response.data;
};