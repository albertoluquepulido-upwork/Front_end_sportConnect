import { Heart, MessageCircle } from 'lucide-react';

import React from 'react';
import Post from '@/components/posts/Post';

const Comentario: React.FC = (
  id: string,
  texto: string,
  id_post: number,
  id_usuario: string,
  created_at: number,
  updated_at: number
) => {
  const [like, setLike] = React.useState(false);

  const formattedDate = new Date(created_at).toLocaleString('es-ES', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleLike = () => setLike((prev) => !prev);

  return (
    <div className="w-full rounded-md border border-gray-400 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="mb-2 flex items-center justify-between gap-4">
        <div className="flex items-center justify-between gap-4">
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

        <button onClick={handleLike} aria-label="Like">
          <Heart
            className="h-5 w-5"
            fill={like ? 'red' : 'none'}
            color={like ? 'red' : 'currentColor'}
          />
        </button>
      </div>

      {/* Body */}
      <div className="mb-4">
        <p className="mb-2 text-sm text-gray-800">{texto}</p>
        {/*{imagen && (
          <img
            src={imagen}
            alt="Imagen del post"
            className="mt-2 max-h-[300px] w-full rounded-md object-cover"
          />
        )}*/}
      </div>

      {/* Footer Actions */}
    </div>
  );
};

export default Comentario;
