// Centralized client config for API base URL and axios instance
// Uses CRA env variable: REACT_APP_API_BASE_URL

import axios from 'axios';

export const API_BASE_URL: string =
  process.env.REACT_APP_API_BASE_URL?.replace(/\/$/, '') || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
