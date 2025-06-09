'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useWindowWidth } from '@/hooks/useWindowWidth';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  BadgeAlert,
  BadgeCheck,
  BadgeMinusIcon,
  ChevronsUpDown,
  LogOut,
  HomeIcon,
} from 'lucide-react';
import { logout } from '@/lib/auth';

export default function Aside() {
  const width = useWindowWidth();
  const [idUsuario, setIdUsuario] = useState<string | null>(null);
  const [logoSrc, setLogoSrc] = useState<string>('/icons/logos/sin_fondo.svg');
  const [nombreUsuario, setNombreUsuario] = useState<string>();
  const [avatar, setAvatar] = useState<string>('icons/logos/avatar.svg');

  useEffect(() => {
    const storedId = localStorage.getItem('idUsuario');
    const storedNombreUsuario = localStorage.getItem('nombreUsuario');
    const storedAvatar = localStorage.getItem('avatar');
    if (storedId) {
      setIdUsuario(storedId);
    }

    if (storedNombreUsuario) {
      setNombreUsuario(storedNombreUsuario);
    }

    if (storedAvatar) {
      setAvatar(storedAvatar);
    }

    setLogoSrc(
      width >= 1280
        ? '/icons/logos/sin_fondo.svg'
        : '/icons/logos/logotipo-header2.svg'
    );
  }, [idUsuario, width]);

  return (
    <aside className="tablet:w-20 laptop:w-60 laptop:px-4 bg-secondary-300 fixed flex h-full w-15 flex-col justify-between gap-10 p-1 py-6 lg:py-10">
      <nav className="flex flex-col items-center gap-10 xl:items-baseline">
        <Link href="/home" className="mb-5 flex justify-center">
          <Image
            src={logoSrc}
            alt="Logo"
            className="tablet:w-100 laptop:w-50 h-10 xl:h-auto"
            width={300}
            height={300}
            priority={true}
          />
        </Link>

        <Link href="/home" className={'elementos-aside'}>
          <HomeIcon className="tablet:w-6 laptop:w-8 h-auto w-5" />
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

        <Link href="/settings" className="elementos-aside">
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

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="data-[state=open]:bg-secondary-200 data-[state=open]:text-sidebar-accent-foreground flex flex-row items-center justify-center gap-2 px-1 py-1.5 text-left text-sm data-[state=open]:rounded-lg">
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarImage src={avatar} alt={nombreUsuario || 'User'} />
              <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>
            <div className="hidden flex-1 text-left text-sm leading-tight xl:grid">
              <span className="truncate font-medium">{nombreUsuario}</span>
              <span className="truncate text-xs">
                {'alex.coronetas@gmail.com'}
              </span>
            </div>
            <ChevronsUpDown className="ml-auto hidden size-4 xl:block" />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
          side={'right'}
          align="end"
          sideOffset={4}
        >
          <DropdownMenuLabel className="p-0 font-normal">
            <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={avatar} alt={nombreUsuario} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{nombreUsuario}</span>
                <span className="truncate text-xs">
                  {'Alex.coronetas@gmail.com'}
                </span>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem className="bg-green-200 text-green-700">
              <BadgeCheck color={'green'} />
              Online
            </DropdownMenuItem>
            <DropdownMenuItem className="text-yellow-500">
              <BadgeAlert color="orange" />
              Don't disturb
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BadgeMinusIcon color="red" />
              Offline
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout}>
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </aside>
  );
}
