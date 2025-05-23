import { api } from '@/lib/utils';

/**
 * Login function to authenticate a user
 * @param email
 * @param password
 *
 * @returns {Promise<[User, any]>} - Returns a promise that resolves to an array containing the user and the response data
 */
export const login = async (email: string, password: string) => {
  try {
    console.log('API URL:', process.env.NEXT_PUBLIC_API_BASE_URL);
    // Obtener cookie CSRF
    // await api.get('/sanctum/csrf-cookie');

    const response = await api.post('/api/login', {
      email,
      password,
    });

    if (response.status !== 200) {
      throw new Error('Login failed');
    }

    localStorage.setItem('idUsuario', response.data.user.id);

    return response;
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
