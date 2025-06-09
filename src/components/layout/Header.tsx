import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <header className="laptop:h-[143] bg-sidebar text-sidebar-foreground z-40 flex h-[72] w-full items-center justify-around p-4">
      <div className="tablet:mx-20 laptop:mx-60 mx-4 flex w-full flex-row items-center justify-between">
        <Link href="/">
          <img
            src="/icons/logos/sin_fondo.svg"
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
            <Button>Sign Up</Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
