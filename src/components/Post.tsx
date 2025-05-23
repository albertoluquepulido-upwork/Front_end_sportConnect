import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Post as PostType } from '../types/Post';

const Post: React.FC<PostType> = ({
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
    <div className="w-full border-[0.000001vh] border-gray-400 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="mb-2 flex items-center gap-4">
        <img
          src={`https://picsum.photos/200/300/?blur`}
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
            src="https://picsum.photos/200/300?grayscale"
            alt="Imagen del post"
            className="mt-2 max-h-[300px] w-full rounded-md object-cover"
          />
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-around border-t pt-2 text-gray-700">
        <button aria-label="Like">
          <Heart className="h-5 w-5" />
        </button>
        <button aria-label="Comment">
          <MessageCircle className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default Post;
