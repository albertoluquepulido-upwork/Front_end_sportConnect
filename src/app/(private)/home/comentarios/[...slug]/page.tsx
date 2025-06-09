'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { PostType } from '@/types/Types';
import Comentario from '@/components/posts/Comentario';
import { getComments } from '@/lib/comments';
import { useParams } from 'next/navigation';
import { getPostById } from '@/lib/posts';
import PostComentado from '@/components/posts/PostComentado';
import PostSkeletonList from '@/components/posts/PostSkeletonList';
import { createNewComment } from '@/lib/posts';
import { CircleX } from 'lucide-react';

export default function Comments() {
  const [post, setPost] = useState<PostType>();
  const [comentarios, setComentarios] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComentario, setNewComentario] = useState<string>('');
  const params = useParams();

  const fetchComments = async () => {
    try {
      const response = await getComments(params.slug as string);

      setComentarios(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPost = async () => {
    try {
      const response = await getPostById(params.slug as string);

      setPost(response.data);
    } catch (error) {
      console.error('Error fetching post:', error);
    }
  };

  useEffect(() => {
    fetchComments();
    fetchPost();
  }, [params.slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log(newComentario);
    console.log(post?.id);
    const response = await createNewComment(newComentario, post?.id as string);

    if (response) {
      setNewComentario('');
      setComentarios((prev) => [...prev, response.data]);
    }
  };

  return (
    <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
      <div className="tablet:mx-10 laptop:mx-20 flex flex-col items-center gap-2">
        <div className="mb-8 flex w-full flex-row items-center justify-between gap-2 pt-8">
          <p className="text-xl font-bold">Comments </p>
        </div>

        {post && <PostComentado {...post} />}
        <div className="flex w-full items-center gap-2 border-[0.000001vh] border-gray-300 bg-white p-2 py-4 shadow-sm">
          <form
            className="flex flex-1 items-center gap-2"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Escribe un comentario..."
              className="focus:ring-primary-400 h-10 w-2/3 flex-1 rounded-md bg-neutral-100 px-3 text-black shadow-sm focus:ring-2 focus:outline-none"
              onChangeCapture={(e: any) => setNewComentario(e.target.value)}
            />

            <input
              type="submit"
              value="Enviar"
              className="btn btn-neutral btn-dash w-1/3 rounded px-4 py-2 font-semibold xl:w-1/7"
            />
          </form>
        </div>
        <Suspense fallback={<PostSkeletonList count={10} />}>
          <div className="flex w-full flex-col items-center gap-2">
            {comentarios.length !== 0 ? (
              <div className="flex w-full flex-col items-start gap-2">
                {comentarios.map((comentario, index) => (
                  <Comentario key={index} {...comentario} />
                ))}
              </div>
            ) : (
              <div className="fondo-entrenamientos flex w-full flex-col items-center gap-4">
                <CircleX className="h-5 w-5 text-red-500 xl:h-7 xl:w-7" />

                <p className="text-md text-center">
                  There is no comments yet. Be the first to comment!
                </p>
              </div>
            )}
          </div>
        </Suspense>
      </div>
    </div>
  );
}
