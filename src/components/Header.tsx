import React from 'react';

const Header = () => {
    return (
        <header className="w-full h-20 bg-secondary-300 text-primary-500 p-4 flex justify-around items-center">
            <div className="max-w-7xl flex flex-row justify-between items-center w-full">
                <h1 className="font-inter font-bold text-xl">SportConnect</h1>
                <button className="rounded-r bg-secondary-500 w-20 h-10"><p>Log In</p></button>
            </div>

        </header>
    );
};

export default Header;