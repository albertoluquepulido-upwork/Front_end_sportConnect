import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

type PostCardProps = {
    id: number;
    titulo: string;
    texto: string;
    imagen?: string;
    id_usuario: number;
    created_at: string;
};

const PostCard: React.FC<PostCardProps> = ({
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

    return (
        <div className="border rounded-md shadow-sm p-4 mb-6 max-w-xl w-full bg-white">
            {/* Header */}
            <div className="flex items-center gap-4 mb-2">
                <img
                    src={`/images/users/${id_usuario}.jpg`} // o una imagen por defecto
                    alt={`Usuario ${id_usuario}`}
                    className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                    <p className="font-semibold">Usuario {id_usuario}</p>
                    <p className="text-sm text-gray-500">{formattedDate}</p>
                </div>
            </div>

            {/* Body */}
            <div className="mb-4">
                <h3 className="font-bold text-md mb-1">{titulo}</h3>
                <p className="text-sm text-gray-800 mb-2">{texto}</p>
                {imagen && (
                    <img
                        src={imagen}
                        alt="Imagen del post"
                        className="w-full max-h-[300px] object-cover rounded-md mt-2"
                    />
                )}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-around pt-2 border-t text-gray-700">
                <button aria-label="Like">
                    <Heart className="w-5 h-5" />
                </button>
                <button aria-label="Comment">
                    <MessageCircle className="w-5 h-5" />
                </button>
            </div>
        </div
