import { api } from '@/lib/utils';
import { ParamValue } from 'next/dist/server/request/params';

export async function getProfile(id: ParamValue | number | null | string) {
  try {
    const response = await api.get(`/api/usuarios/${id}`);

    return response.data;
  } catch (error: any) {
    console.error('Error fetching profile:', error);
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
