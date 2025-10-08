import axios from 'axios';
import { ApartmentQuery, ApartmentResponse, ApartmentStats } from '@/types/apartment';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const apartmentApi = {
  // Get apartments with filters
  getApartments: async (query: ApartmentQuery = {}): Promise<ApartmentResponse> => {
    const response = await api.get('/api/apartments', { params: query });
    return response.data;
  },

  // Get apartment by ID
  getApartment: async (id: string) => {
    const response = await api.get(`/api/apartments/${id}`);
    return response.data;
  },

  // Get apartment statistics
  getStats: async (): Promise<ApartmentStats> => {
    const response = await api.get('/api/apartments/stats/overview');
    return response.data;
  },
};

export const developerApi = {
  // Get all developers
  getDevelopers: async () => {
    const response = await api.get('/api/developers');
    return response.data;
  },

  // Get developer by ID
  getDeveloper: async (id: string) => {
    const response = await api.get(`/api/developers/${id}`);
    return response.data;
  },
};

export const districtApi = {
  // Get all districts
  getDistricts: async () => {
    const response = await api.get('/api/districts');
    return response.data;
  },

  // Get district by ID
  getDistrict: async (id: string) => {
    const response = await api.get(`/api/districts/${id}`);
    return response.data;
  },
};

export default api;
