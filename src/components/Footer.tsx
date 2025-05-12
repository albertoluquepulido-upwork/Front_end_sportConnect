import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-secondary-300 text-primary-500 tablet:mt-20 flex h-fit w-full items-center justify-around p-4 lg:mt-30 lg:h-[250]">
      <div className="items-left tablet:mx-20 laptop:mx-60 tablet:flex-row tablet:justify-between tablet:items-center flex w-full flex-col justify-around gap-4 gap-x-2">
        <section className="tablet:order-2 flex flex-col gap-2">
          <h1 className="font-inter text-xl font-bold drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] lg:text-3xl">
            SportConnect
          </h1>
          <div className="tablet:align-center tablet:justify-center flex flex-row gap-2">
            <a href="#">
              <img src="/icons/facebook.svg" alt="Facebook" />
            </a>
            <a href="">
              <img src="/icons/Vector-1.svg" alt="Facebook" />
            </a>
            <a href="">
              <img src="/icons/Vector.svg" alt="Facebook" />
            </a>
          </div>
        </section>

        <section className="tablet:order-1 flex flex-col gap-2">
          <h3 className="font-bold">SportConnect</h3>
          <a href="">Login</a>
          <a href="">Sign up</a>
          <a href="">Features</a>
        </section>

        <section className="tablet:order-3 flex flex-col gap-2">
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
