import apiClient from './client';
import { Document } from '../types';

export interface DocumentFilters {
  search?: string;
  department?: string;
  type?: string;
  fileType?: string;
  approvalStatus?: string;
  page?: number;
  limit?: number;
}

export const fetchDocuments = async (filters: DocumentFilters = {}): Promise<Document[]> => {
  const params = new URLSearchParams();
  if (filters.search) params.append('search', filters.search);
  if (filters.department) params.append('department', filters.department);
  if (filters.type) params.append('type', filters.type);
  if (filters.fileType) params.append('fileType', filters.fileType);
  if (filters.approvalStatus) params.append('approvalStatus', filters.approvalStatus);
  if (filters.page) params.append('page', String(filters.page));
  if (filters.limit) params.append('limit', String(filters.limit));

  const response = await apiClient.get<Document[]>(`/documents?${params.toString()}`);
  return response.data;
};

export const fetchDocumentById = async (id: string): Promise<Document> => {
  const response = await apiClient.get<Document>(`/documents/${id}`);
  return response.data;
};

export const createDocument = async (formData: FormData): Promise<Document> => {
  const response = await apiClient.post<Document>('/documents', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateDocument = async (id: string, data: Partial<Document>): Promise<Document> => {
  const response = await apiClient.patch<Document>(`/documents/${id}`, data);
  return response.data;
};

export const deleteDocument = async (id: string): Promise<void> => {
  await apiClient.delete(`/documents/${id}`);
};

export const approveDocument = async (id: string): Promise<Document> => {
  const response = await apiClient.post<Document>(`/documents/${id}/approve`);
  return response.data;
};

export const rejectDocument = async (id: string, reason: string): Promise<Document> => {
  const response = await apiClient.post<Document>(`/documents/${id}/reject`, { reason });
  return response.data;
};

export const acknowledgeDocument = async (id: string): Promise<Document> => {
  const response = await apiClient.post<Document>(`/documents/${id}/acknowledge`);
  return response.data;
};

export const bulkAction = async (action: 'approve' | 'delete' | 'publish', documentIds: string[]): Promise<void> => {
  await apiClient.post('/documents/bulk', { action, documentIds });
};