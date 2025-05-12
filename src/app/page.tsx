import React from 'react';

import HeroSection from '../components/HeroSection';

export default function Home() {
  return (
      <div id="main_landing" className="w-full h-full flex flex-col min-h-screen">
          <HeroSection/>
          <div id="conBorder" className="flex flex-col items-center justify-center mx-4 tablet:mx-20 laptop:mx-60">
              <section className="w-full flex flex-col tablet:flex-row justify-between mt-50 gap-6 tablet:gap-10">
                  <article className="flex flex-col gap-9">
                      <h3 className="text-4xl w-full">Log your <span className="text-secondary-400">Workouts</span></h3>
                      <p className=" ">Record your workouts with an intuitive interface that’s more powerful than a notebook and
                          designed to stay out of your way.</p>
                      <ul className="flex flex-col gap-4">
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Access a vast collection of exercises</li>
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Create and save custom exercises</li>
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Organize your favorite workouts</li>
                      </ul>
                  </article>
                  <img className="w-[466] h-[355] tablet:w-[250] tablet:h-[400] lg:w-[750] lg:h-[350] 2xl:w-[1000] object-cover object-center rounded-xl" src="/images/Home/home_2.webp" alt="home_4"/>
              </section>
              <section className="w-full flex flex-col tablet:flex-row justify-between mt-10 gap-6 lg:mt-20 lg:gap-10">
                  <img
                      className="w-[366] h-[255] tablet:w-[325] tablet:h-[450] lg:w-[450] lg:h-[400] lg:w-max-lg 2xl:w-[777] 2xl:h-[350]  object-cover object-center rounded-xl order-2 tablet:order-1"
                      src="/images/Home/home_3.webp"
                      alt="home_3"/>
                  <article className="flex flex-col gap-9 order-1 tablet:order-2">
                      <h3 className="text-4xl"><span className="text-secondary-400">Engaging</span> social community</h3>
                      <p className=" ">Transform your fitness journey from a solitary endeavor into a shared experience with our vibrant
                          social community.</p>
                      <ul className="flex flex-col gap-4">
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Connect with athletes to share workouts and
                              motivation.
                          </li>
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Like and comment on other’s sessions</li>
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Discover new routines shared by the
                              community.
                          </li>
                      </ul>
                  </article>
              </section>

              <section className="w-full flex flex-col tablet:flex-row justify-between mt-10 gap-6 mb-10 lg:mt-20 lg:gap-10">
                  <article className="flex flex-col gap-9">
                      <h3 className="text-4xl w-full">Take <span className="text-secondary-400">control</span> of your training</h3>
                      <p className=" ">Elevate your fitness journey with our Advanced Progress Tracking feature. Keep track of your best sets, max 1RM, , and more.</p>
                      <ul className="flex flex-col gap-4">
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Monitor your performance with analytics and graphs.</li>
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Keep track of your best sets</li>
                          <li className="flex flex-row gap-4"><img src="/icons/Add_task.svg" alt="add"/>Analyze a muscle group to optimize your training</li>
                      </ul>
                  </article>
                  <img className="w-[466] h-[355] tablet:w-[763] tablet:h-[350] lg:w-[400] lg:h-[350] 2xl:w-[1000] 2xl:h-[350] object-cover object-center rounded-xl" src="/images/Home/home_4.webp" alt="home_2"/>
              </section>
          </div>
      </div>
  )
      ;
}