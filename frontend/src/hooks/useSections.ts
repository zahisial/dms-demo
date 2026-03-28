import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchISO9000Sections, createSection } from '../api/sections';

export const useISO9000Sections = () => {
  return useQuery({
    queryKey: ['sections', 'iso9000'],
    queryFn: fetchISO9000Sections,
  });
};

export const useCreateSection = (type: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { title: string; color: string; icon: string }) => createSection(type, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sections', type] });
    },
  });
};