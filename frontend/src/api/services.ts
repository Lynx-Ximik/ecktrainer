import apiClient from './client';
import {
  Category,
  Pathology,
  EcgFilm,
  Attempt,
  CreateAttemptDto,
} from '../types';

export const categoriesService = {
  getAll: () => apiClient.get<Category[]>('/categories'),
  getOne: (id: string) => apiClient.get<Category>(`/categories/${id}`),
  create: (data: Partial<Category>) =>
    apiClient.post<Category>('/categories', data),
  update: (id: string, data: Partial<Category>) =>
    apiClient.patch<Category>(`/categories/${id}`, data),
  delete: (id: string) => apiClient.delete(`/categories/${id}`),
};

export const pathologiesService = {
  getAll: () => apiClient.get<Pathology[]>('/pathologies'),
  getOne: (id: string) => apiClient.get<Pathology>(`/pathologies/${id}`),
  create: (data: Partial<Pathology>) =>
    apiClient.post<Pathology>('/pathologies', data),
  update: (id: string, data: Partial<Pathology>) =>
    apiClient.patch<Pathology>(`/pathologies/${id}`, data),
  delete: (id: string) => apiClient.delete(`/pathologies/${id}`),
};

export const ecgFilmsService = {
  getAll: (categoryId?: string) =>
    apiClient.get<EcgFilm[]>('/ecg-films', {
      params: { categoryId },
    }),
  getRandom: (categoryId?: string) =>
    apiClient.get<EcgFilm>('/ecg-films/random', {
      params: { categoryId },
    }),
  getOne: (id: string) => apiClient.get<EcgFilm>(`/ecg-films/${id}`),
  create: (formData: FormData) =>
    apiClient.post<EcgFilm>('/ecg-films', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
  update: (id: string, formData: FormData) =>
    apiClient.patch<EcgFilm>(`/ecg-films/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
  delete: (id: string) => apiClient.delete(`/ecg-films/${id}`),
};

export const attemptsService = {
  create: (data: CreateAttemptDto) =>
    apiClient.post<Attempt>('/attempts', data),
  getAll: (userId?: string, filmId?: string) =>
    apiClient.get<Attempt[]>('/attempts', {
      params: { userId, filmId },
    }),
  getOne: (id: string) => apiClient.get<Attempt>(`/attempts/${id}`),
  getUserStatistics: (userId: string) =>
    apiClient.get(`/attempts/statistics/${userId}`),
};
