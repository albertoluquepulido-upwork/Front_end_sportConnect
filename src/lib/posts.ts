import { api } from '@/lib/utils';
import FormData from 'form-data';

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
    const formData = new FormData();

    if (data.titulo) formData.append('titulo', data.titulo);
    if (data.texto) formData.append('texto', data.texto);
    if (data.imagen) formData.append('imagen', data.imagen[0]);

    const response = await api.post('/api/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response;
  } catch (e) {
    console.error('Error creating post:', e);
    throw e;
  }
};

export const getPostById = async (id: number | string) => {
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

export const getLikes = async (postId: string | undefined) => {
  try {
    const response = await api.get(`/api/likes/post/${postId}`);

    return response.data;
  } catch (error) {
    console.error('Error fetching likes:', error);
    throw error;
  }
};

export const createLike = async (
  postId?: string | number | undefined,
  commentId?: string | number | undefined
) => {
  try {
    const response = await api.post(`/api/likes`, {
      id_post: postId ?? null,
      id_comentario: commentId ?? null,
    });

    return response.data;
  } catch (error) {
    console.error('Error toggling like:', error);
    throw error;
  }
};

export const getLikeComment = async (
  commentId: string | number | undefined
) => {
  try {
    const response = await api.get(`/api/likes/comentario/${commentId}`);

    return response.data;
  } catch (error) {
    console.error('Error fetching likes:', error);
    throw error;
  }
};

export const createNewComment = async (text: string, id_post: string) => {
  try {
    console.log(text, id_post);
    const response = await api.post(`/api/comentarios`, {
      texto: text,
      id_post: id_post,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching likes:', error);
    throw error;
  }
};
