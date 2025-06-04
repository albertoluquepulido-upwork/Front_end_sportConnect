import React, { useEffect, useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Post as PostType } from '../../types/Post';
import { useRouter } from 'next/navigation';
import { getProfile } from '@/lib/profile';

const getUserById = async (id: number) => {
  try {
    const response = await getProfile(id);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
};

const Post: React.FC<PostType> = ({
  titulo,
  texto,
  imagen,
  id_usuario,
  created_at,
}) => {
  const router = useRouter();
  const [like, setLike] = useState(false);
  const [usuario, setUsuario] = useState<any>({ data: {} });

  useEffect(() => {
    const getUserById = async (id: number) => {
      try {
        setUsuario(await getProfile(id));
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };

    getUserById(id_usuario);
  }, []);

  console.log(imagen);

  const formattedDate = new Date(created_at).toLocaleString('es-ES', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleLike = () => setLike((prev) => !prev);

  return (
    <div className="w-full border border-gray-400 bg-white p-4 shadow-sm">
      {/* Header */}
      <div
        className="mb-2 flex items-center gap-4"
        onClick={() => router.push(`/profile/${id_usuario}`)}
        aria-label={`Ir al perfil del usuario ${id_usuario}`}
      >
        <img
          src={`${usuario.data.avatar}`}
          alt={`Usuario ${id_usuario}`}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold">{usuario.data.nombre_usuario}</p>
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

      {/* Footer Actions */}
      <div className="flex items-center justify-around border-t pt-2 text-gray-700">
        <button onClick={handleLike} aria-label="Like">
          <Heart
            className="h-5 w-5"
            fill={like ? 'red' : 'none'}
            color={like ? 'red' : 'currentColor'}
          />
        </button>
        <button aria-label="Comment">
          <MessageCircle className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default Post;
