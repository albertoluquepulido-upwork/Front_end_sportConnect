import { api } from '@/lib/utils';
import { ParamValue } from 'next/dist/server/request/params';
import FormData from 'form-data';

export async function getProfile(id: ParamValue | number | null | string) {
  try {
    const response = await api.get(`/api/usuarios/${id}`);

    return response.data;
  } catch (error: any) {
    console.warn('Error fetching profile:', error);
    return 404;
  }
}

export async function getFollowers(id: ParamValue) {
  try {
    const followers = await api.get(`/api/seguidores/${id}`);

    return followers.data.data.length;
  } catch (error: any) {
    console.error('Error fetching followers:', error);
    throw error;
  }
}

export async function getFollowed(id: ParamValue) {
  try {
    const followed = await api.get(`/api/seguidores/seguidos/${id}`);

    return followed.data.data.length;
  } catch (error: any) {
    console.error('Error fetching followed:', error);
    throw error;
  }
}

export async function checkSeguido(id: ParamValue) {
  try {
    const response = await api.get(`/api/seguidores/verificarSeguido/${id}`);
    return response.data.seguido;
  } catch (error: any) {
    console.error('Error checking followed status:', error);
    throw error;
  }
}

export async function follow(id: number) {
  try {
    const response = await api.post(`/api/seguidores`, {
      id_seguido: id,
    });
    return response.data;
  } catch (error: any) {
    console.error('Error checking followed status:', error);
    throw error;
  }
}

export async function unFollow(id: number) {
  try {
    const response = await api.delete(`/api/seguidores/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error checking followed status:', error);
    throw error;
  }
}

export async function updateUser(data: any) {
  try {
    const formData = new FormData();

    if (data.nombre_usuario)
      formData.append('nombre_usuario', data.nombre_usuario);
    if (data.nombre) formData.append('nombre', data.nombre);
    if (data.apellidos) formData.append('apellidos', data.apellidos);
    if (data.email) formData.append('email', data.email);
    if (data.avatar) formData.append('avatar', data.avatar);

    const response = await api.post(`/api/usuarios/update`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (e) {
    console.error('Error updating user:', e);
    throw e;
  }
}

export async function updateVisibilidad(data: any) {
  try {
    console.log(data);
    const response = await api.post(`/api/usuarios/update`, data);

    return response.data;
  } catch (e) {
    console.error('Error updating user:', e);
    throw e;
  }
}

export async function changePassword(data: any) {
  try {
    console.log(data);
    const response = await api.post(`/api/usuarios/changePassword`, data);

    return response.data;
  } catch (e) {
    console.error('Error updating password:', e);
    throw e;
  }
}
