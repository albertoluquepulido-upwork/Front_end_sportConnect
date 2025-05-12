import React from 'react';

const Header = () => {
    return (
        <header className="w-full h-[72] laptop:h-[143] bg-secondary-300 text-primary-500 p-4 flex justify-around items-center">
            <div className="flex flex-row justify-between items-center w-full mx-4 tablet:mx-20 laptop:mx-60">
                <h1 className="font-inter font-bold text-xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">SportConnect</h1>
                <button className="rounded-md bg-secondary-500 w-20 h-10"><p>Log In</p></button>
            </div>

        </header>
    );
};

export default Header;