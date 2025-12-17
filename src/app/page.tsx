'use client';

import React, { Suspense, useState, useEffect, memo } from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown } from 'lucide-react';

const AmbientParticles = memo(() => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map(() => ({
      size: `${Math.random() * 3 + 1}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${Math.random() * 20 + 10}s`,
      delay: `-${Math.random() * 30}s`,
    }));
    setParticles(newParticles);
  }, []);

  if (particles.length === 0) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute bg-primary/20 rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            animation: `float ${p.duration} ease-in-out infinite`,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
});
AmbientParticles.displayName = 'AmbientParticles';

const PageContent = memo(() => {
  const ROBOT_SCENE_URL =
    'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';

  return (
    <>
      <div className="absolute top-4 left-4 z-20">
        <h1 className="group font-headline text-lg md:text-xl font-extrabold tracking-tighter relative text-primary">
          𝕍𝕆𝕃ℝ𝕀𝕏
        </h1>
      </div>

      <div className="absolute top-0 left-0 right-0 z-20 flex justify-center p-4">
        <AnimeNavBarDemo />
      </div>

      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 animate-in fade-in duration-1000">
        <div className="max-w-xs md:max-w-md space-y-2 text-left">
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-foreground" style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.3)' }}>
                Hey, I’m Naeel — aka <span className="text-primary">𝕍𝕆𝕃ℝ𝕀𝕏</span>.
            </h2>
            <p className="font-headline text-lg md:text-2xl text-foreground/70" style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.2)' }}>
                Design. Code. Animate. Repeat.
            </p>
        </div>
      </div>
      
      <InteractiveRobotSpline
        scene={ROBOT_SCENE_URL}
        className="absolute inset-0 z-10"
      />

      <div className="absolute left-4 bottom-4 z-20 hidden md:flex items-center justify-center origin-bottom-left -rotate-90">
        <div className="flex items-center gap-4 whitespace-nowrap text-xs uppercase tracking-widest text-foreground/40">
          <span>Creative Web Developer</span>
          <div className="w-16 h-px bg-foreground/40" />
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-foreground/60 animate-bounce">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </div>
    </>
  );
});
PageContent.displayName = 'PageContent';

export default function Home() {
  return (
    <main>
      <div className="relative w-screen h-screen overflow-hidden bg-black">
        <Suspense fallback={null}>
          <AmbientParticles />
        </Suspense>
        <Suspense fallback={null}>
          <PageContent />
        </Suspense>
      </div>
    </main>
  );
}
