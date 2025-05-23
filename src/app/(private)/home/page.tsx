'use client';

import React, { useEffect, useState } from 'react';
import CrearPost from '@/components/CrearPost';
import Post from '@/components/Post';
import { Post as PostType } from '@/types/Post';
import { api } from '@/lib/utils';
import { createNewPost } from '@/lib/posts';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [contenido, setContenido] = useState('');
  const [imagen, setImagen] = useState('');
  const [posts, setPosts] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/api/posts/latest/5');
        console.log(res.data);
        setPosts(res.data.data);
      } catch (error) {
        console.error('Error al cargar el JSON:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nuevoPost: any = {
      titulo: title,
      texto: contenido,
      imagen,
    };

    const response = await createNewPost(nuevoPost);

    nuevoPost.created_at = new Date().toISOString();

    console.log('Response' + response);
    if (response.status === 201) {
      console.log('Post creado con éxito');
      setPosts([nuevoPost, ...posts]);
      setIsModalOpen(false);
      setTitle('');
      setContenido('');
      setImagen('');
    } else {
      console.error('Error al crear el post');
    }
  };

  if (loading) return <p className="mt-10 text-center">Cargando posts...</p>;

  return (
    <div
      id="main_landing"
      className="flex h-full min-h-screen w-full flex-col items-center"
    >
      <div className="tablet:mx-20 laptop:mx-60 mx-4 w-full max-w-4xl">
        <div className="flex w-full flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xl font-bold">Home</p>
          <button
            className="bg-primary-400 h-8 rounded-lg px-4 font-semibold text-white hover:cursor-pointer"
            onClick={handleClick}
          >
            Crear Post
          </button>
        </div>
        <CrearPost isOpen={isModalOpen} onClose={handleClose}>
          <div className="mb-4 flex w-full items-center justify-between">
            <h2 className="text-xl font-bold">Publish a new post!</h2>
            <img
              src="/icons/close.svg"
              alt="Logo"
              className="cursor-pointer"
              onClick={handleClose}
            />
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Título"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-100 px-3 text-black shadow-sm focus:ring-2 focus:outline-none"
              required
            />
            <textarea
              placeholder="Contenido"
              value={contenido}
              onChange={(e) => setContenido(e.target.value)}
              className="focus:ring-secondary-300 min-h-[100px] w-full rounded-md bg-neutral-100 px-3 py-2 text-black shadow-sm focus:ring-2 focus:outline-none"
              required
            />
            <input
              type="text"
              placeholder="URL de la imagen (opcional)"
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
              className="focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-100 px-3 text-black shadow-sm focus:ring-2 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-primary-400 mt-2 rounded px-4 py-2 font-semibold text-white"
            >
              Post
            </button>
          </form>
        </CrearPost>

        <div className="mt-8 flex w-full flex-col items-center">
          {posts.map((post, index) => (
            <Post key={index} {...post} />
          ))}
        </div>
      </div>
    </div>
  );
}
