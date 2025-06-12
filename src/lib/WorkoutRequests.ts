import { api } from '@/lib/utils';
import { ParamValue } from 'next/dist/server/request/params';

export const getWorkoutsByUserId = async (
  id: ParamValue | number | null | string
) => {
  try {
    if (!id) {
      id = localStorage.getItem('idUsuario');
    }

    const response = await api.get(`/api/entrenamientos/usuario/${id}`);

    return response.data;
  } catch (error) {
    console.error('Error fetching workouts:', error);
    throw error;
  }
};

export const getExercises = async () => {
  try {
    const response = await api.get('/api/ejercicios/category/strength');

    return response;
  } catch (error) {
    console.error('Error fetching exercises:', error);
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await api.get('/api/ejercicios/getAll/category');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

export const getMuscles = async () => {
  try {
    const response = await api.get('/api/ejercicios/getAll/muscles');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching muscles:', error);
    throw error;
  }
};

export const getEquipment = async () => {
  try {
    const response = await api.get('/api/ejercicios/getAll/equipment');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching equipment:', error);
    throw error;
  }
};

export const getForce = async () => {
  try {
    const response = await api.get('/api/ejercicios/getAll/force');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching force types:', error);
    throw error;
  }
};

export const getFilteredExercises = async (filters: {
  category?: string;
  muscle?: string;
  equipment?: string;
  force?: string;
}) => {
  try {
    const queryParams = new URLSearchParams();
    if (filters.category) queryParams.append('category', filters.category);
    if (filters.muscle) queryParams.append('muscle', filters.muscle);
    if (filters.equipment) queryParams.append('equipment', filters.equipment);
    if (filters.force) queryParams.append('force', filters.force);

    const url = queryParams.toString()
      ? `/api/ejercicios/getAll/filter?${queryParams.toString()}`
      : '/api/ejercicios';

    const response = await api.get(url);
    return response;
  } catch (error) {
    console.error('Error fetching filtered exercises:', error);
    throw error;
  }
};

export const createNewWorkout = async (workoutData: any) => {
  try {
    const idUsuario = localStorage.getItem('idUsuario');

    const response = await api.post(`/api/entrenamientos`, workoutData);

    return response;
  } catch (error) {
    console.error('Error creating new workout:', error);
    throw error;
  }
};

export const deleteWorkout = async (id: string) => {
  try {
    console.log(id);
    const response = await api.delete(`/api/entrenamientos/${id}`);
    return response.data;
  } catch (error) {
    console.warn('Error deleting workout:', error);
    throw error;
  }
};
