'use client';

import { span } from 'framer-motion/client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from "react";

export default function Aside() {
    const pathname = usePathname();

    const linkClasses = (path: string) =>
        `flex items-center gap-2 px-4 py-2 rounded-md hover:bg-secondary-400 transition ${
            pathname === path ? 'bg-secondary-500 text-white font-bold' : 'text-black'
        }`;

    return (
        <aside className="w-20 lg:w-60 bg-secondary-300 min-h-screen p-4 flex flex-col gap-4">
            <Link href="/" className={linkClasses('/home')}>
                <img
                    src="/icons/logos/sin_fondo.svg"
                    alt="Logo"
                    className="h-auto w-20 lg:w-23 xl:w-40"
                />
                <span className="hidden lg:inline">Inicio</span>
            </Link>

            <nav className="flex flex-col gap-2">
                <Link href="/home" className={linkClasses('/home')}>
                    <img
                        src="/icons/logos/profile.svg"
                        alt="Logo"
                        className="h-auto w-30 tablet:w-43 laptop:w-40"
                    />
                    <span className="hidden lg:inline">Inicio</span>
                </Link>

                <Link href="/home/perfil" className={linkClasses('/home/perfil')}>
                    <img
                        src="/icons/logos/dumbbell.svg"
                        alt="Logo"
                        className="h-auto w-30 tablet:w-43 laptop:w-40"
                    />
                    <span className="hidden lg:inline">Perfil</span>
                </Link>

                <Link href="/home/ajustes" className={linkClasses('/home/ajustes')}>
                    <img
                        src="/icons/logos/profile.svg"
                        alt="Logo"
                        className="h-auto w-30 tablet:w-43 laptop:w-40"
                    />
                    <span className="hidden lg:inline">Ajustes</span>
                </Link>
            </nav>

            <div className="mt-auto">
                <button className="w-full flex items-center gap-2 px-4 py-2 rounded-md hover:bg-red-400 transition text-black">
                    <img
                        src="/icons/logos/configuration.svg"
                        alt="Logo"
                        className="h-auto w-20 lg:w-23 xl:w-40"
                    />
                    <span className="hidden lg:inline">Cerrar sesión</span>
                </button>
            </div>
        </aside>
    );
}
