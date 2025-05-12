import React from 'react';

const Footer = () => {
    return (
        <footer
            className="w-full h-fit bg-secondary-300 text-primary-500 p-4 flex tablet:mt-20  lg:mt-30 justify-around items-center lg:h-[250]">
            <div className="flex flex-col justify-around items-left gap-x-2 w-full tablet:mx-20 laptop:mx-60 tablet:flex-row tablet:justify-between tablet:items-center gap-4">
                <section className="tablet:order-2 flex flex-col gap-2">
                    <h1 className="font-inter font-bold text-xl lg:text-3xl">SportConnect</h1>
                    <div className="flex flex-row tablet:align-center tablet:justify-center gap-2">
                        <a href="#"><img src="/icons/facebook.svg" alt="Facebook"/></a>
                        <a href=""><img src="/icons/Vector-1.svg" alt="Facebook"/></a>
                        <a href=""><img src="/icons/Vector.svg" alt="Facebook"/></a>
                    </div>
                </section>

                <section className="flex flex-col tablet:order-1 gap-2">
                    <h3 className="font-bold">SportConnect</h3>
                    <a href="">Login</a>
                    <a href="">Sign up</a>
                    <a href="">Features</a>
                </section>

                <section className="flex flex-col tablet:order-3 gap-2">
                    <h3 className="font-bold">Contact</h3>
                    <a href="">SportConnect@gmail.com</a>
                    <a href="">@sportconnect</a>
                    <a href="">+34 722 30 04 06</a>
                </section>
            </div>
        </footer>
);
};

export default Footer;