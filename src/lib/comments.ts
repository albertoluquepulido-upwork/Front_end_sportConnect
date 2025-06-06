import { api } from '@/lib/utils';

export const getComments = async (id: string) => {
  try {
    const response = await api.get(`/api/comentarios/posts/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }
};
