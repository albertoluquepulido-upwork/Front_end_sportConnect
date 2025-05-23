import { api } from '@/lib/utils';

export const posts = async (nposts: number) => {
  try {
    console.log('API URL:', process.env.NEXT_PUBLIC_API_BASE_URL);
    // Obtener cookie CSRF
    // await api.get('/sanctum/csrf-cookie');
    const response = await api.get(`/api/posts/latest/${nposts}`);

    if (response.status !== 200) {
      throw new Error('Posts get failed');
    }

    return response.data.user;
  } catch (error) {
    console.error('Error get posts:', error);
    throw error;
  }
};

export const createNewPost = async (data: any) => {
  try {
    console.log(data);
    const response = await api.post('/api/posts', data);

    return response;
  } catch (e) {
    console.error('Error creating post:', e);
    throw e;
  }
};
