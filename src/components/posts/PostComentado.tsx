import React, { useEffect } from 'react';
import { PostType } from '@/types/Types';
import { getProfile } from '@/lib/profile';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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
  const [usuario, setUsuario] = React.useState<any>({ data: {} });
  const router = useRouter();

  const fetchData = async () => {
    try {
      // Obtener información del usuario
      const userResponse = await getProfile(id_usuario);
      setUsuario(userResponse);

      // Obtener likes del POST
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
  return (
    <div className="border-b-border bg-card text-card-foreground w-full border-1 p-4 shadow-sm">
      {/* Header */}
      <div
        className="mb-2 flex cursor-pointer items-center gap-4"
        onClick={() => router.push(`/profile/${usuario.data.id}`)}
        aria-label={`Ir al perfil del usuario ${id_usuario}`}
      >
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
          <p className="text-sm text-gray-500">{formattedDate}</p>
        </div>
      </div>

      {/* Body */}
      <div className="mb-4">
        <h3 className="text-md mb-1 font-bold">{titulo}</h3>
        <p className="mb-2 text-sm">{texto}</p>
        {imagen && (
          <Image
            src={imagen}
            alt="Imagen del post"
            className="mt-2 max-h-[300px] w-full rounded-md object-cover"
            width={500}
            height={200}
            priority={true}
          />
        )}
      </div>
    </div>
  );
};

export default PostComentado;
