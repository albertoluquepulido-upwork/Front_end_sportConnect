import { api } from '@/lib/utils';

export const posts = async (nposts: number) => {
  try {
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

export const getPostById = async (id: number) => {
  try {
    const response = await api.get(`/api/posts/${id}`);

    if (response.status !== 200) {
      throw new Error('Post not found');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching post by ID:', error);
    throw error;
  }
};
