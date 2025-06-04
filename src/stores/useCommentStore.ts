import { create } from 'zustand';

interface PostInfo {
  titulo: string;
  texto: string;
  imagen: string | null;
  id_usuario: number;
  created_at: string;
}

interface PostState {
  post: PostInfo | null;
  setPost: (post: PostInfo) => void;
  clearPost: () => void;
}

export const usePostStore = create<PostState>((set) => ({
  post: null,
  setPost: (post) => set({ post }),
  clearPost: () => set({ post: null }),
}));
