import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-sidebar text-sidebar-foreground tablet:mt-20 flex h-fit w-full items-center justify-around p-4 lg:mt-30 lg:h-[250]">
      <div className="items-left tablet:mx-20 laptop:mx-60 tablet:flex-row tablet:justify-between tablet:items-center flex w-full flex-col justify-around gap-4 gap-x-2">
        <section className="tablet:order-2 flex flex-col gap-2">
          <h1 className="font-inter text-xl font-bold lg:text-3xl">
            SportConnect
          </h1>
          <div className="tablet:align-center tablet:justify-center flex flex-row gap-2">
            <a href="#">
              <img src="/icons/facebook.svg" alt="Facebook" />
            </a>
            <a href="">
              <img src="/icons/Vector-1.svg" alt="Instagram" />
            </a>
            <a href="">
              <img src="/icons/Vector.svg" alt="Twitter" />
            </a>
          </div>
        </section>

        <section className="tablet:order-1 flex flex-col gap-2">
          <h3 className="font-bold">SportConnect</h3>
          <Link href="/login">Login</Link>
          <Link href="/signUp1">Sign up</Link>
          <Link href="/">Features</Link>
        </section>

        <section className="tablet:order-3 flex flex-col gap-2">
          <h3 className="font-bold">Contact</h3>
          <a href="mailto:sportconnect@gmail.com">SportConnect@gmail.com</a>
          <a href="">@sportconnect</a>
          <a href="tel:+34722300406">+34 722 30 04 06</a>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
