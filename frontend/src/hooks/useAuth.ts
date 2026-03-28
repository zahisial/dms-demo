import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { login, logout, fetchCurrentUser, getCurrentUser } from '../api/auth';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const { data: user, isLoading } = useQuery({
    queryKey: ['user'],
    queryFn: fetchCurrentUser,
    initialData: currentUser,
    enabled: !!currentUser,
  });

  const loginMutation = useMutation({
    mutationFn: (credentials: { email: string; password: string }) => login(credentials.email, credentials.password),
    onSuccess: (user) => {
      queryClient.setQueryData(['user'], user);
      navigate('/');
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      logout(); // synchronous, but async wrapper makes it return a Promise
    },
    onSuccess: () => {
      queryClient.clear();
      navigate('/login');
    },
  });

  return {
    user,
    isLoading,
    login: loginMutation.mutate,
    logout: logoutMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
  };
};