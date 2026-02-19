import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Issue {
  id: number;
  title: string;
  description: string;
  category?: string;
  priority?: string;
  status: string;
  location?: string;
  reporter_name?: string;
  reporter_email?: string;
  reporter_phone?: string;
  predicted_category?: string;
  predicted_priority?: string;
  sentiment_score?: number;
  sentiment_label?: string;
  confidence_score?: number;
  is_duplicate: boolean;
  duplicate_of?: number;
  image_url?: string;
  created_at: string;
  updated_at?: string;
  resolved_at?: string;
}

export interface IssueCreate {
  title: string;
  description: string;
  location?: string;
  reporter_name?: string;
  reporter_email?: string;
  reporter_phone?: string;
  image_url?: string;
}

export interface IssueUpdate {
  title?: string;
  description?: string;
  category?: string;
  priority?: string;
  status?: string;
  location?: string;
}

export const issueService = {
  getAll: async (params?: {
    skip?: number;
    limit?: number;
    status?: string;
    category?: string;
    priority?: string;
  }): Promise<Issue[]> => {
    const response = await api.get('/issues/', { params });
    return response.data;
  },

  getById: async (id: number): Promise<Issue> => {
    const response = await api.get(`/issues/${id}`);
    return response.data;
  },

  create: async (issue: IssueCreate): Promise<Issue> => {
    const response = await api.post('/issues/', issue);
    return response.data;
  },

  update: async (id: number, issue: IssueUpdate): Promise<Issue> => {
    const response = await api.put(`/issues/${id}`, issue);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/issues/${id}`);
  },

  getStats: async () => {
    const response = await api.get('/issues/stats/summary');
    return response.data;
  },

  uploadImage: async (file: File): Promise<{ filename: string; url: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export default api;
