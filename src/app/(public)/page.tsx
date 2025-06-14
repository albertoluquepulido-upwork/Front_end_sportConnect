import React from 'react';

import HeroSection from '../../components/ui/HeroSection';

export default function Home() {
  return (
    <div
      id="main_landing"
      className="laptop:mb-62 tablet:mb-62 text-foreground mb-90 flex h-full min-h-screen w-full flex-col rounded-b-xl"
    >
      <HeroSection />
      <div
        id="conBorder"
        className="tablet:mx-20 laptop:mx-60 mx-4 flex flex-col items-center justify-center"
      >
        <section className="tablet:flex-row tablet:gap-10 mt-50 flex w-full flex-col justify-between gap-6">
          <article className="tablet:w-1/2 flex w-full flex-col gap-9">
            <h3 className="w-full text-4xl">
              Log your <span className="text-secondary-400">Workouts</span>
            </h3>
            <p className=" ">
              Record your workouts with an intuitive interface that’s more
              powerful than a notebook and designed to stay out of your way.
            </p>
            <ul className="flex flex-col gap-4">
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Access a vast collection of exercises
              </li>
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Create and save custom exercises
              </li>
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Organize your favorite workouts
              </li>
            </ul>
          </article>
          <img
            className="lg:w-max-lg tablet:order-1 tablet:w-1/2 order-2 h-100 w-full rounded-xl object-cover object-center lg:h-[400] 2xl:h-[350]"
            src="/images/Home/home_2.webp"
            alt="home_4"
          />
        </section>
        <section className="tablet:flex-row tablet:gap-10 mt-50 flex w-full flex-col justify-between gap-6">
          <img
            className="lg:w-max-lg tablet:order-1 tablet:w-1/2 order-2 w-full rounded-xl object-cover object-center lg:h-[400] 2xl:h-[350]"
            src="/images/Home/home_3.webp"
            alt="home_3"
          />
          <article className="tablet:order-2 tablet:w-1/2 order-1 flex w-full flex-col gap-9">
            <h3 className="text-4xl">
              <span className="text-secondary-400">Engaging</span> social
              community
            </h3>
            <p className=" ">
              Transform your fitness journey from a solitary endeavor into a
              shared experience with our vibrant social community.
            </p>
            <ul className="flex flex-col gap-4">
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Connect with athletes to share workouts and motivation.
              </li>
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Like and comment on other’s sessions
              </li>
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Discover new routines shared by the community.
              </li>
            </ul>
          </article>
        </section>

        <section className="tablet:flex-row mt-10 mb-10 flex w-full flex-col justify-between gap-6 lg:mt-20 lg:gap-10">
          <article className="tablet:w-1/2 flex w-full flex-col gap-9">
            <h3 className="w-full text-4xl">
              Take <span className="text-secondary-400">control</span> of your
              training
            </h3>
            <p className=" ">
              Elevate your fitness journey with our Advanced Progress Tracking
              feature. Keep track of your best sets, max 1RM, , and more.
            </p>
            <ul className="flex flex-col gap-4">
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Monitor your performance with analytics and graphs.
              </li>
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Keep track of your best sets
              </li>
              <li className="flex flex-row gap-4">
                <img src="/icons/Add_task.svg" alt="add" />
                Analyze a muscle group to optimize your training
              </li>
            </ul>
          </article>
          <img
            className="lg:w-max-lg tablet:order-1 tablet:w-1/2 order-2 w-full rounded-xl object-cover object-center lg:h-[400] 2xl:h-[350]"
            src="/images/Home/home_4.webp"
            alt="home_2"
          />
        </section>
      </div>
    </div>
  );
}
