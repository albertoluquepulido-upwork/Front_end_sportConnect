'use client';

import { span } from 'framer-motion/client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from "react";

export default function Aside() {
    const pathname = usePathname();



    return (
        <aside className="w-20 tablet:w-30 laptop:w-60 bg-secondary-300 min-h-screen p-4 flex flex-col gap-4">
            <Link href="/">
                <img
                    src="/icons/logos/sin_fondo.svg"
                    alt="Logo"
                    className="h-auto w-5 tablet:w-10 laptop:w-8"
                />
            </Link>

            <nav className="flex flex-col ">
                <Link href="/home" className="flex flex-row gap-4 items-center hover:bg-secondary-100 rounded-lg p-2">
                    <img
                        src="/icons/logos/home.svg"
                        alt="Logo"
                        className="h-auto w-5 tablet:w-10 laptop:w-8"
                    />
                    <span className="font-inter text-primary-700 hidden laptop:inline">Home</span>
                </Link>

                <Link href="/home/perfil" className="flex flex-row gap-4 items-center hover:bg-secondary-100 rounded-lg p-2">
                    <img
                        src="/icons/logos/dumbbell.svg"
                        alt="Logo"
                        className="h-auto w-5 tablet:w-10 laptop:w-8"
                    />
                    <span className="font-inter text-primary-700 hidden laptop:inline">Workouts</span>
                </Link>

                <Link href="/home/ajustes" className="flex flex-row gap-4 items-center hover:bg-secondary-100 rounded-lg p-2">
                    <img
                        src="/icons/logos/profile.svg"
                        alt="Logo"
                        className="h-auto w-5 tablet:w-10 laptop:w-8"
                    />
                    <span className="font-inter text-primary-700 hidden laptop:inline">Profile</span>
                </Link>

                <Link href="/home/ajustes" className="flex flex-row gap-4 items-center hover:bg-secondary-100 rounded-lg p-2">
                    <img
                        src="/icons/logos/configuration.svg"
                        alt="Logo"
                        className="h-auto w-5 tablet:w-10 laptop:w-8"
                    />
                    <span className="font-inter text-primary-700 hidden laptop:inline">Settings</span>
                </Link>
            </nav>
        </aside>
    );
}
