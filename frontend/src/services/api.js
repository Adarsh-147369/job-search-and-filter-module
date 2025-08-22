import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const jobService = {

  searchJobs: async (searchRequest) => {
    const response = await apiClient.post('/jobs/search', searchRequest);
    return response.data;
  },

  getAllJobs: async (page = 0, size = 10, sortBy = 'postedDate', sortDirection = 'DESC') => {
    const response = await apiClient.get('/jobs', {
      params: { page, size, sortBy, sortDirection }
    });
    return response.data;
  },

  getJobById: async (id) => {
    const response = await apiClient.get(`/jobs/${id}`);
    return response.data;
  },

  getJobsByDepartment: async (department, page = 0, size = 10) => {
    const response = await apiClient.get(`/jobs/department/${department}`, {
      params: { page, size }
    });
    return response.data;
  },

  getFilterOptions: async () => {
    const response = await apiClient.get('/jobs/filters');
    return response.data;
  },

  getRecommendations: async (skills, experienceLevel, limit = 5) => {
    const response = await apiClient.post('/jobs/recommendations', {
      skills,
      experienceLevel,
      limit
    });
    return response.data;
  },

  searchJobsByKeyword: async (keyword, page = 0, size = 10) => {
    const response = await apiClient.get(`/jobs/search/${keyword}`, {
      params: { page, size }
    });
    return response.data;
  }
};

export default apiClient;