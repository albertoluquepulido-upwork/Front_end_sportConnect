import { useEffect, useState } from 'react';

export function useWindowWidth() {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    // Función para actualizar el ancho
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Ejecutar al montar
    handleResize();

    // Añadir event listener
    window.addEventListener('resize', handleResize);

    // Limpiar al desmontar
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowWidth;
}
