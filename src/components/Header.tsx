import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="laptop:h-[143] bg-secondary-300 text-primary-500 flex h-[72] w-full items-center justify-around p-4">
      <div className="tablet:mx-20 laptop:mx-60 mx-4 flex w-full flex-row items-center justify-between">
        <Link href="/">
          <img
            src="/icons/logos/sin_fondo.svg"
            alt="Logo"
            className="h-auto w-20 lg:w-23 xl:w-40"
          />
        </Link>
        <div>
          <Link href="/login" className="tablet:inline-block hidden">
            <button className="h-10 w-20 hover:cursor-pointer">
              <p>Log In</p>
            </button>
          </Link>
          <Link href="/sign_up">
            <button className="bg-secondary-500 h-10 w-20 rounded-md hover:cursor-pointer">
              <p>Sign up</p>
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
