'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useWindowWidth } from '@/hooks/useWindowWidth';
import Image from 'next/image';

export default function Aside() {
  const pathname = usePathname();
  const width = useWindowWidth();
  const [idUsuario, setIdUsuario] = useState<string | null>(null);
  const [logoSrc, setLogoSrc] = useState<string>('/icons/logos/sin_fondo.svg');

  useEffect(() => {
    const storedId = localStorage.getItem('idUsuario');
    if (storedId) {
      setIdUsuario(storedId);
    }

    setLogoSrc(
      width >= 1280
        ? '/icons/logos/sin_fondo.svg'
        : '/icons/logos/logotipo-header2.svg'
    );
  }, [idUsuario, width]);

  return (
    <aside className="tablet:w-20 laptop:w-60 laptop:px-4 bg-secondary-300 fixed flex h-full w-15 flex-col gap-10 p-1 py-6 lg:py-10">
      <Link href="/home" className="flex justify-center">
        <Image
          src={logoSrc}
          alt="Logo"
          className="tablet:w-100 laptop:w-50 h-10 xl:h-auto"
          width={300}
          height={300}
          priority={true}
        />
      </Link>

      <nav className="flex flex-col items-center gap-10 xl:items-baseline">
        <Link href="/home" className={'elementos-aside'}>
          <Image
            src="/icons/logos/home.svg"
            alt="Logo"
            className="tablet:w-6 laptop:w-8 h-auto w-5"
            width={300}
            height={300}
          />
          <span className="font-inter text-primary-700 laptop:inline hidden">
            Home
          </span>
        </Link>

        <Link href="/workouts" className="elementos-aside">
          <img
            src="/icons/logos/dumbbell.svg"
            alt="Logo"
            className="tablet:w-6 laptop:w-8 h-auto w-5"
          />
          <span className="font-inter text-primary-700 laptop:inline hidden">
            Workouts
          </span>
        </Link>

        <Link href={`/profile/${idUsuario}`} className="elementos-aside">
          <img
            src="/icons/logos/profile.svg"
            alt="Logo"
            className="tablet:w-6 laptop:w-8 h-auto w-5"
          />
          <span className="font-inter text-primary-700 laptop:inline hidden">
            Profile
          </span>
        </Link>

        <Link href="/home/ajustes" className="elementos-aside">
          <img
            src="/icons/logos/configuration.svg"
            alt="Logo"
            className="tablet:w-6 laptop:w-8 h-auto w-5"
          />
          <span className="font-inter text-primary-700 laptop:inline hidden">
            Settings
          </span>
        </Link>
      </nav>
    </aside>
  );
}
