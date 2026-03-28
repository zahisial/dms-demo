import apiClient from './client';
import { ISO9000Section } from '../types'; // adjust types as needed

export const fetchISO9000Sections = async (): Promise<ISO9000Section[]> => {
  const response = await apiClient.get<ISO9000Section[]>('/sections/iso9000');
  return response.data;
};

export const createSection = async (type: string, data: { title: string; color: string; icon: string }): Promise<ISO9000Section> => {
  const response = await apiClient.post<ISO9000Section>(`/sections/${type}`, data);
  return response.data;
};

// Similar functions for other section types (CE, EDC, ISO2)