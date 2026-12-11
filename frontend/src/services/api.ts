import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: `${API_BASE}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 65000,
});

// Automatic token injection
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('terra_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Auth API
export const authApi = {
  register: (data: any) => apiClient.post('/auth/register', data),
  login: (data: any) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
  logout: () => apiClient.post('/auth/logout'),
  forgotPassword: (email: string) => apiClient.post('/auth/forgot-password', { email }),
  resetPassword: (token: string, new_password: string) =>
    apiClient.post('/auth/reset-password', { token, new_password }),
  verifyEmail: (token: string) => apiClient.post('/auth/verify-email', { token }),
  sendVerification: () => apiClient.post('/auth/send-verification'),
};

// Users API
export const usersApi = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data: any) => apiClient.put('/users/profile', data),
  getPreferences: () => apiClient.get('/users/preferences'),
  updatePreferences: (data: any) => apiClient.put('/users/preferences', data),
};

// Projects API
export const projectsApi = {
  list: () => apiClient.get('/projects'),
  create: (data: any) => apiClient.post('/projects', data),
  get: (id: string) => apiClient.get(`/projects/${id}`),
  update: (id: string, data: any) => apiClient.put(`/projects/${id}`, data),
  delete: (id: string) => apiClient.delete(`/projects/${id}`),
  duplicate: (id: string) => apiClient.post(`/projects/${id}/duplicate`),
};

// Location API
export const locationApi = {
  geocode: (query: string) => apiClient.post('/locations/geocode', { query }),
  reverseGeocode: (latitude: number, longitude: number) =>
    apiClient.post('/locations/reverse-geocode', { latitude, longitude }),
  getProfile: (latitude: number, longitude: number) =>
    apiClient.post('/locations/profile', { latitude, longitude }),
  compare: (coordinates: Array<{ latitude: number; longitude: number }>) =>
    apiClient.post('/locations/compare', { coordinates }),
};

// Environmental Engine API
export const environmentApi = {
  analyze: (latitude: number, longitude: number, project_id?: string) =>
    apiClient.post('/environment/analyze', { latitude, longitude, project_id }),
};

// Renewable Energy API
export const energyApi = {
  analyze: (latitude: number, longitude: number) =>
    apiClient.post('/energy/analyze', { latitude, longitude }),
  solar: (data: any) => apiClient.post('/energy/solar', data),
  wind: (data: any) => apiClient.post('/energy/wind', data),
  hybrid: (data: any) => apiClient.post('/energy/hybrid', data),
};

// Agricultural API
export const agricultureApi = {
  analyze: (data: any) => apiClient.post('/agriculture/analyze', data),
  recommend: (data: any) => apiClient.post('/agriculture/recommend', data),
};

// Crops API
export const cropsApi = {
  list: (params?: any) => apiClient.get('/crops', { params }),
  get: (cropName: string) => apiClient.get(`/crops/${encodeURIComponent(cropName)}`),
  compare: (crop_names: string[]) => apiClient.post('/crops/compare', { crop_names }),
};

// Plant Health API
export const plantHealthApi = {
  analyzeImage: (formData: FormData) =>
    apiClient.post('/plant-health/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Irrigation API
export const irrigationApi = {
  analyze: (data: any) => apiClient.post('/irrigation/analyze', data),
};

// Water API
export const waterApi = {
  analyze: (latitude: number, longitude: number) =>
    apiClient.post('/water/analyze', { latitude, longitude }),
};

// Satellite API
export const satelliteApi = {
  analyze: (
    latitude: number,
    longitude: number,
    options?: {
      collection?: string;
      start_date?: string;
      end_date?: string;
      max_cloud_cover?: number;
    }
  ) =>
    apiClient.post('/satellite/analyze', {
      latitude,
      longitude,
      ...options,
    }),
};

// Climate Risk API
export const climateApi = {
  analyze: (latitude: number, longitude: number) =>
    apiClient.post('/climate/analyze', { latitude, longitude }),
};

// Land Parcel API
export const landApi = {
  analyze: (data: any) => apiClient.post('/land/analyze', data),
};

// Digital Twin API
export const digitalTwinApi = {
  simulate: (latitude: number, longitude: number, scenarios: any[]) =>
    apiClient.post('/digital-twin/scenarios', { latitude, longitude, scenarios }),
};

// Carbon API
export const carbonApi = {
  estimate: (data: any) => apiClient.post('/carbon/estimate', data),
};

// Waste API
export const wasteApi = {
  analyze: (data: any) => apiClient.post('/waste/analyze', data),
};

// Market API
export const marketApi = {
  getData: (crop_name?: string) => apiClient.get('/market/data', { params: { crop_name } }),
  recordPrice: (data: any) => apiClient.post('/market/record', data),
};

// Terra AI Assistant API
export const aiApi = {
  status: () => apiClient.get('/ai/status'),
  chat: (
    message: string,
    latitude?: number,
    longitude?: number,
    language: string = 'en',
    history?: Array<{ role: string; content: string }>,
    page_context?: string,
    sensor_telemetry?: Record<string, any>
  ) =>
    apiClient.post('/ai/chat', {
      message,
      latitude,
      longitude,
      language,
      history,
      page_context,
      sensor_telemetry,
    }),
};

// Sustainability Planner API
export const sustainabilityApi = {
  generate: (data: any) => apiClient.post('/sustainability/generate', data),
  studioBlueprint: (data: any) => apiClient.post('/sustainability/studio-blueprint', data),
};

// Reports API
export const reportsApi = {
  generate: (data: any) => apiClient.post('/reports/generate', data),
  list: () => apiClient.get('/reports'),
  downloadUrl: (filename: string) => `${API_BASE}/api/v1/reports/${filename}/download`,
};

// Notifications API
export const notificationsApi = {
  list: () => apiClient.get('/notifications'),
  markRead: (id: string) => apiClient.put(`/notifications/${id}/read`),
};
