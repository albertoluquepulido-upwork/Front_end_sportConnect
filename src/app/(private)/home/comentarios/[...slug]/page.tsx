'use client';

import React, { useEffect, useState } from 'react';
import { Post as PostType } from '@/types/Post';
import { createNewPost } from '@/lib/posts';
import Comentario from '@/components/posts/Comentario';

import { useParams } from 'next/navigation';
import { load } from 'next/dist/compiled/@edge-runtime/primitives/load';

export default function Home() {
  const [comentarios, setComentarios] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(false);
  const params = useParams();

  useEffect(() => {
    const loadPage = async () => {};

    loadPage();
  }, []);

  if (loading) {
    return (
      <div
        id="main_landing"
        className="flex h-full min-h-screen w-full flex-col items-center justify-center"
      >
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  return (
    <div
      id="main_landing"
      className="flex h-full min-h-screen w-full flex-col items-center"
    >
      <div className="tablet:mx-20 laptop:mx-60 mx-4 w-full max-w-4xl">
        <div className="mb-8 flex w-full flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xl font-bold">Post </p>
        </div>
        <div className="flex w-full items-center gap-2 border-1 border-gray-400 p-2 shadow-sm">
          <img
            src="/icons/close.svg"
            alt="Cerrar"
            className="h-6 w-6 cursor-pointer"
          />

          <form className="flex flex-1 items-center gap-2">
            <input
              type="text"
              placeholder="Escribe un comentario..."
              className="focus:ring-secondary-300 h-10 flex-1 rounded-md bg-neutral-100 px-3 text-black shadow-sm focus:ring-2 focus:outline-none"
            />

            <input
              type="submit"
              value="Enviar"
              className="bg-primary-400 rounded px-4 py-2 font-semibold text-white"
            />
          </form>
        </div>
        <div className="flex w-full flex-col items-center">
          {comentarios.map((comentario, index) => (
            <Comentario key={index} {...comentario} />
          ))}
        </div>
      </div>
    </div>
  );
}
