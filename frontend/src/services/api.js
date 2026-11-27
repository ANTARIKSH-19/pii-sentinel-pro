import axios from 'axios';

const API_BASE = '/api'; // Vite dev server proxies to backend if set up

export const getHealth = async () => {
  return axios.get(`${API_BASE}/health`).then((res) => res.data);
};

export const getConfig = async () => {
  return axios.get(`${API_BASE}/config`).then((res) => res.data);
};

export const getPrivacy = async () => {
  return axios.get(`${API_BASE}/privacy`).then((res) => res.data);
};

export const postAuditEvent = async (payload) => {
  return axios.post(`${API_BASE}/audit/events`, payload).then((res) => res.data);
};

export const getAnalytics = async () => {
  return axios.get(`${API_BASE}/analytics/summary`).then((res) => res.data);
};

export const getAuditEvents = async (skip = 0, limit = 50) => {
  return axios.get(`${API_BASE}/audit/events`, { params: { skip, limit } }).then((res) => res.data);
};
