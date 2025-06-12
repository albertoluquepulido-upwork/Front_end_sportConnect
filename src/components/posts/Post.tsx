import React, { useEffect, useState } from 'react';
import { Heart, MessageCircle, Trash } from 'lucide-react';
import { PostType } from '@/types/Types';
import { useRouter } from 'next/navigation';
import { getProfile } from '@/lib/profile';
import { getLikes, createLike } from '@/lib/posts';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { deletePost } from '@/lib/posts';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Post: React.FC<PostType> = ({
  id,
  titulo,
  texto,
  imagen,
  id_usuario,
  created_at,
  propietario,
}) => {
  const router = useRouter();
  const [like, setLike] = useState(false);
  const [usuario, setUsuario] = useState<any>({ data: {} });
  const [numLikes, setNumLikes] = useState<any>(0);
  const [isLiking, setIsLiking] = useState(false);

  const fetchData = async () => {
    try {
      // Obtener información del usuario
      const userResponse = await getProfile(id_usuario);
      setUsuario(userResponse);

      // Obtener likes del POST
      const likesResponse = await getLikes(id);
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

      const response = await createLike(id, undefined);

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

  const handleDelete = async () => {
    await deletePost(id);
  };

  return (
    <div className="border-b-border bg-card text text-card-foreground w-full rounded-xl border-[0.00001vh] p-4 shadow-sm">
      {/* Header */}
      <header
        className="mb-2 flex w-full cursor-pointer items-center gap-4"
        onClick={() => router.push(`/profile/${usuario.data.id}`)}
        aria-label={`Ir al perfil del usuario ${id_usuario}`}
      >
        <div className="mb-2 flex w-full cursor-pointer items-center gap-4">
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
            <p className="text-muted-foreground text-sm">{formattedDate}</p>
          </div>
        </div>
        {propietario ? (
          <Trash
            color="red"
            onClick={handleDelete}
            className="items hover:cursor-pointer"
          />
        ) : (
          <></>
        )}
      </header>

      {/* Body */}
      <div className="mb-4">
        <h3 className="text-md mb-1 font-bold">{titulo}</h3>
        <p className="mb-2 text-sm">{texto}</p>
        {imagen && (
          <Image
            src={imagen}
            width={2000}
            height={400}
            alt="Cloudinary Image"
            quality={100}
          />
        )}
      </div>
      <Separator className="mt-4 mb-4" />

      {/* Footer Actions */}
      <div className="flex items-center justify-around p-4 pt-2">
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
        <button
          aria-label="Comment"
          onClick={() => router.push(`/home/comentarios/${id}`)}
        >
          <MessageCircle className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default Post;
