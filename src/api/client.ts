import axios from 'axios';
import { storage } from '../storage';

export const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || '',
});

apiClient.interceptors.request.use(async (config) => {
  const rawSession = await storage.getItem('auth_token');
  if (rawSession) {
    const session = JSON.parse(rawSession) as { token: string };
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});
