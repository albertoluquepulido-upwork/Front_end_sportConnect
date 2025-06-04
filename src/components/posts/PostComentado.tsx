import React from 'react';
import { Post as PostType } from '../../types/Post';

const PostComentado: React.FC<PostType> = ({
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
    </div>
  );
};

export default PostComentado;
