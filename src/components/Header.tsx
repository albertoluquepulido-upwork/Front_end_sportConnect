import React from 'react';
import Link from "next/link";

const Header = () => {
    return (
        <header className="w-full h-[72] laptop:h-[143] bg-secondary-300 text-primary-500 p-4 flex justify-around items-center">
            <div className="flex flex-row justify-between items-center w-full mx-4 tablet:mx-20 laptop:mx-60">
                <img src="/icons/logos/sin_fondo.svg" alt="Logo" className="h-40 w-auto"/>
                <div>
                    <Link href="/login">
                        <button className="w-20 h-10 hover:cursor-pointer"><p>Log In</p></button>
                    </Link>
                    <Link href="/sign_up">
                        <button className="rounded-md bg-secondary-500 w-20 h-10 hover:cursor-pointer"><p>Sign up</p></button>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;