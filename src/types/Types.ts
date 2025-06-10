import { ParamValue } from 'next/dist/server/request/params';

export type PostType = {
  id?: string;
  titulo?: string;
  texto?: string;
  imagen?: string;
  id_usuario?: number;
  created_at: string;
  propietario?: boolean | undefined;
};

export type ErrorAxios = {
  status: number;
  message: string;
  data?: any;
};

export type UserType = {
  id?: number;
  nombre: string;
  apellidos: string;
  email: string;
  nombre_usuario?: string;
  avatar?: string;
  estado?: string;
  visibilidad?: string;
  email_verified_at?: string;
  created_at?: string;
  updated_at?: string;
  propietario?: false;
};

export type GetResponseUsuario = {
  data: UserType;
  message?: string;
};

export type SetType = {
  repeticiones: number;
  acabado?: boolean;
  peso: number;
};

export type EntrenamientoType = {
  id?: number;
  nombre: string;
  descripcion?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
  usuario_id?: number;
  sets?: SetType[];
  created_at?: string;
  updated_at?: string;
};
