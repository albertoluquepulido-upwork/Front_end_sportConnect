import { Heart, MessageCircle } from 'lucide-react';

import React, { useEffect, useState } from 'react';
import { getProfile } from '@/lib/profile';
import { createLike, getLikeComment } from '@/lib/posts';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Comentario = ({ id, texto, id_post, id_usuario, created_at }: any) => {
  const [like, setLike] = useState(false);
  const [usuario, setUsuario] = useState<any>({ data: {} });
  const [numLikes, setNumLikes] = useState<any>(0);
  const [isLiking, setIsLiking] = useState(false);

  const fetchData = async () => {
    try {
      // Obtener información del usuario
      const userResponse = await getProfile(id_usuario);
      setUsuario(userResponse);

      const likesResponse = await getLikeComment(id);
      setNumLikes(likesResponse.data.length);

      // Establecer el estado de like basado en la respuesta
      if (likesResponse && typeof likesResponse.liked === 'boolean') {
        setLike(likesResponse.liked);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    // Solo ejecutar si tenemos los ID's necesarios
    if (id_usuario && id) {
      fetchData();
    }
  }, [id_usuario, id]);

  const formattedDate = new Date(created_at).toLocaleString('es-ES', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleLike = async () => {
    if (isLiking || !id) return;

    setIsLiking(true);

    try {
      const newLikeState = !like;
      const currentCount = numLikes;

      setLike(newLikeState);

      const response = await createLike(undefined, id);

      // Actualizar con los datos reales del servidor
      if (response && typeof response.liked === 'boolean') {
        setLike(response.liked);
        setNumLikes(currentCount + (newLikeState ? 1 : -1));
      }
    } catch (error) {
      console.error('Error toggling like:', error);

      // Revertir cambios en caso de error
      setLike(like);
      if (numLikes) {
        setNumLikes((prev: any) => ({
          ...prev,
        }));
      }
    } finally {
      setIsLiking(false);
    }
  };

  // Función helper para obtener el contador de likes de forma segura
  const getLikeCount = () => {
    if (!numLikes || typeof numLikes !== 'number' || isNaN(numLikes)) {
      return 0;
    }
    return numLikes;
  };

  return (
    <div className="border-b-border bg-card text-card-foreground w-full rounded-md border p-4 shadow-sm">
      {/* Header */}
      <div className="mb-2 flex items-center justify-between gap-4">
        <div className="flex items-center justify-between gap-4">
          <Avatar className="border-card-foreground h-10 w-10 rounded-full border-2 xl:h-15 xl:w-15">
            <AvatarImage
              src={usuario?.data?.avatar}
              alt={usuario?.data?.nombre_usuario}
            />
            <AvatarFallback className="rounded-lg">
              {usuario?.data?.nombre_usuario}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{usuario.data.nombre_usuario}</p>
            <p className="tablet:inline-block text-muted-foreground hidden text-sm">
              {formattedDate}
            </p>
          </div>
        </div>

        <button
          onClick={handleLike}
          disabled={isLiking}
          aria-label="Like"
          className={`flex items-center gap-1 transition-opacity ${
            isLiking ? 'cursor-not-allowed opacity-50' : 'hover:opacity-80'
          }`}
        >
          <Heart
            className={`h-5 w-5 transition-all ${isLiking ? 'scale-110' : ''}`}
            fill={like ? 'red' : 'none'}
            color={like ? 'red' : 'currentColor'}
          />
          <span className="text-sm">{getLikeCount()}</span>
        </button>
      </div>

      {/* Body */}
      <div className="mb-4">
        <p className="text-md mb-2">{texto}</p>
      </div>
    </div>
  );
};

export default Comentario;
