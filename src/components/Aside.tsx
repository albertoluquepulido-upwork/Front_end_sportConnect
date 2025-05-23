'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { useWindowWidth } from '@/hooks/useWindowWidth';

export default function Aside() {
  const pathname = usePathname();
  const width = useWindowWidth();

  const logoSrc =
    width < 1205
      ? '/icons/logos/logotipo-header2.svg'
      : '/icons/logos/sin_fondo.svg';

  return (
    <aside className="tablet:w-20 laptop:w-60 laptop:px-4 bg-secondary-300 fixed flex h-full w-15 flex-col gap-10 p-1 py-6 lg:py-10">
      <Link href="/" className="flex justify-center">
        <img
          src={logoSrc}
          alt="Logo"
          className="tablet:w-100 laptop:w-50 h-10 xl:h-auto"
        />
      </Link>

      <nav className="flex flex-col items-center gap-10 xl:items-baseline">
        <Link href="/home" className={'elementos-aside'}>
          <img
            src="/icons/logos/home.svg"
            alt="Logo"
            className="tablet:w-6 laptop:w-8 h-auto w-5"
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

        <Link href="/home/ajustes" className="elementos-aside">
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
