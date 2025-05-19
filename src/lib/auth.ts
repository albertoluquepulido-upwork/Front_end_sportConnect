import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:80',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Login function to authenticate a user
 * @param email
 * @param password
 *
 * @returns {Promise<[User, any]>} - Returns a promise that resolves to an array containing the user and the response data
 */
export const login = async (email: string, password: string) => {
  try {
    // Obtener cookie CSRF
    // await api.get('/sanctum/csrf-cookie');

    const response = await api.post('/api/login', {
      email,
      password,
    });

    if (response.status !== 200) {
      throw new Error('Login failed');
    }

    return response.data.user;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

export const registerUser = async (
  email: string,
  password: string,
  nombre: string,
  apellidos: string,
  nombre_usuario: string
) => {
  const body = {
    nombre: nombre,
    apellidos: apellidos,
    nombre_usuario: nombre_usuario,
    email: email,
    password: password,
  };

  try {
    const response = await api.post('/api/register', body);

    console.log('Respuesta:', response.data);
  } catch (err) {
    console.error('Error en la petición:', err);
  }
};
