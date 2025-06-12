'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import ShinyText from '@/components/animations/ShinyText';
import Magnet from '@/components/animations/Magnet';

const Header = () => {
  const { theme } = useTheme();
  const [logoSrc, setLogoSrc] = useState<string>('/icons/logos/sin_fondo.svg');

  useEffect(() => {
    setLogoSrc(
      theme === 'light'
        ? '/icons/logos/sin_fondo.svg'
        : '/icons/logos/sin-fondo-blanco.svg'
    );
  }, [theme]);

  return (
    <header className="laptop:h-[143] bg-sidebar text-sidebar-foreground z-40 flex h-[72] w-full items-center justify-around p-4">
      <div className="tablet:mx-20 laptop:mx-60 mx-4 flex w-full flex-row items-center justify-between">
        <Link href="/">
          <img
            src={logoSrc}
            alt="Logo"
            className="h-auto w-20 lg:w-23 xl:w-40"
          />
        </Link>
        <div className="flex flex-row items-center gap-4">
          <Link href="/login" className="tablet:inline-block">
            <p className="flex h-10 w-20 items-center justify-center hover:cursor-pointer">
              Log In
            </p>
          </Link>
          <Link href="/signUp1" className="tablet:inline-block hidden">
            {/*<Button>Sign Up</Button>*/}
            <Magnet
              className="hover:pointer hover:shadow-none"
              padding={50}
              disabled={false}
              magnetStrength={10}
            >
              <Button>
                <ShinyText
                  text="Sign Up"
                  disabled={false}
                  speed={1}
                  className="custom-class"
                />
              </Button>
            </Magnet>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
