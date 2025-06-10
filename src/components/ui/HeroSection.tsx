'use client';

import SplitText from '@/components/animations/SplitText';

export default function HeroSection() {
  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <div className="relative h-screen w-full bg-[url('/images/Home/home_1.webp')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-8 px-4 text-center text-white">
        {/*<h2 className="flex flex-col space-y-1 text-6xl font-bold md:text-9xl">
          <span>Rethink</span>
          <span className="text-secondary-400">Your</span>
          <span>Training</span>
        </h2>*/}
        <SplitText
          text={`
          <span>Rethink</span>
          <span class="text-secondary-400">Your</span>
          <span>Training</span>
        `}
          className="flex flex-col space-y-1 text-6xl font-bold md:text-9xl"
          delay={80}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
        />
        <p className="mt-6 max-w-md text-base font-medium opacity-80 md:text-lg">
          Sport connect is a free website that allows you to improve your
          trainings by keeping tracks of your workouts.
        </p>
      </div>
    </div>
  );
}
