'use client';

import React, { useEffect, useState } from 'react';
import CrearPost from '@/components/posts/CrearPost';
import Post from '@/components/posts/Post';
import { PostType } from '@/types/Types';
import { api } from '@/lib/utils';
import { createNewPost } from '@/lib/posts';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

import PostSkeletonList from '@/components/posts/PostSkeletonList';
import axios from 'axios';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [contenido, setContenido] = useState('');
  const [imagen, setImagen] = useState('');
  const [posts, setPosts] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/api/posts/latest/5');
        setPosts(res.data.data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          if (error.status === 403) {
            router.replace('/login?error=Please verify your email address');
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [router]);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nuevoPost: PostType = {
      titulo: title,
      texto: contenido,
      imagen,
      created_at: new Date().toISOString(),
    };

    const response = await createNewPost(nuevoPost);

    console.log('Response' + response);
    if (response.status === 201) {
      setPosts([nuevoPost, ...posts]);
      setIsModalOpen(false);
      setTitle('');
      setContenido('');
      setImagen('');
    } else {
      console.error('Error al crear el post');
    }
  };

  return (
    <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
      <div className="tablet:mx-10 laptop:mx-20 flex flex-col items-center gap-15 xl:gap-10">
        <div className="flex w-full flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xl font-bold">Home</p>
          <button className="btn btn-neutral btn-dash" onClick={handleClick}>
            Create a new Post
          </button>
        </div>
        <CrearPost isOpen={isModalOpen} onClose={handleClose}>
          <div className="mb-4 flex w-full items-center justify-between">
            <h2 className="text-xl font-bold">Publish a new post!</h2>
            <Image
              src="/icons/close.svg"
              alt="Logo"
              className="cursor-pointer"
              onClick={handleClose}
              width={24}
              height={24}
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
            <button type="submit" className="btn btn-neutral btn-dash">
              Post
            </button>
          </form>
        </CrearPost>

        {loading ? (
          <PostSkeletonList count={5} />
        ) : (
          <div className="mt-8 flex w-full flex-col items-center gap-4">
            {posts.map((post, index) => (
              <Post key={index} {...post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
