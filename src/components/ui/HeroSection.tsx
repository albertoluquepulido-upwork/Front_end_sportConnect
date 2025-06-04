'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function HeroSection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Mayor desplazamiento y efecto fade
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [1, 0.5, 0]);

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full bg-[url('/images/home/home_1.webp')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-8 px-4 text-center text-white">
        <motion.h2
          style={{ y }}
          className="flex flex-col space-y-1 text-6xl font-bold md:text-9xl"
        >
          <span>Rethink</span>
          <span className="text-secondary-400">Your</span>
          <span>Training</span>
        </motion.h2>
        <motion.p
          style={{ y, opacity }}
          className="mt-6 max-w-md text-base font-medium md:text-lg"
        >
          Sport connect is a free website that allows you to improve your
          trainings by keeping tracks of your workouts.
        </motion.p>
      </div>
    </div>
  );
}
