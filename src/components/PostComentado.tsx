import React, {useEffect} from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Post as PostType } from '../types/Post';
import {posts as PostGet} from "@/lib/posts";

const Post: React.FC<PostType> = ({
                                      id,
                                      titulo,
                                      texto,
                                      imagen,
                                      id_usuario,
                                      created_at,
                                  }) => {
    const formattedDate = new Date(created_at).toLocaleString('es-ES', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = GetComentarios(20); // Cambia por tu API real
                const data = await res.json();
                setComents(data);
            } catch (error) {
                console.error('Error al obtener los Comentarios:', error);
            } finally {
                setLoading(false);
            }
        };

    return (
        <div className="w-full border-1 border-gray-400 bg-white p-4 shadow-sm">
            {/* Header */}
            <div className="mb-2 flex items-center gap-4">
                <img
                    src={`/images/users/${id_usuario}.jpg`}
                    alt={`Usuario ${id_usuario}`}
                    className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                    <p className="font-semibold">Usuario {id_usuario}</p>
                    <p className="text-sm text-gray-500">{formattedDate}</p>
                </div>
            </div>

            {/* Body */}
            <div className="mb-4">
                <h3 className="text-md mb-1 font-bold">{titulo}</h3>
                <p className="mb-2 text-sm text-gray-800">{texto}</p>
                {imagen && (
                    <img
                        src={imagen}
                        alt="Imagen del post"
                        className="mt-2 max-h-[300px] w-full rounded-md object-cover"
                    />
                )}
            </div>
            <div className="mt-8 flex w-full flex-col items-center">
                {coments.map((coment) => (
                    <Post key={post.id} {...post} />
                ))}
            </div>
        </div>
    );
    };

    export default Post;
