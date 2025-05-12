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
            className="relative h-screen w-full bg-cover bg-center bg-[url('/images/home/home_1.webp')]"
        >
            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white gap-8">
                <motion.h2
                    style={{ y}}
                    className="font-bold text-6xl md:text-9xl flex flex-col space-y-1"
                >
                    <span>Rethink</span>
                    <span className="text-secondary-400">Your</span>
                    <span>Training</span>
                </motion.h2>
                <motion.p
                    style={{ y, opacity }}
                    className="mt-6 max-w-md text-base md:text-lg font-medium"
                >
                    Sport connect is a free website that allows you to improve your trainings by keeping tracks of your workouts.
                </motion.p>
            </div>
        </div>
    );
}

