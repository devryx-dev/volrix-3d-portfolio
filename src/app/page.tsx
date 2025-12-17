'use client';

import React, { useState, useEffect, memo } from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown } from 'lucide-react';

const AmbientParticles = () => {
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

  if (!particles.length) {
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
};


const PageContent = memo(() => {
  const ROBOT_SCENE_URL =
    'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';

  return (
    <>
      <div className="absolute top-4 left-4 z-20">
          <h1 className="group font-headline text-lg md:text-xl font-extrabold tracking-tighter relative">
            <span className="bg-gradient-to-r from-primary via-primary/70 to-background bg-clip-text text-transparent">
              𝕍𝕆𝕃ℝ𝕀𝕏
            </span>
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-primary via-primary/70 to-background rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-x-0 group-hover:scale-x-100 origin-left"></span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/70 to-background rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
          </h1>
      </div>

      {/* Top Navigation */}
      <div className="absolute top-0 left-0 right-0 z-20 flex justify-center p-4">
        <AnimeNavBarDemo />
      </div>

      {/* 3D Spline Scene */}
      <InteractiveRobotSpline
        scene={ROBOT_SCENE_URL}
        className="absolute inset-0 z-10"
      />

      {/* Left Vertical Identity Strip */}
      <div className="absolute left-4 bottom-4 z-20 hidden md:flex items-center justify-center origin-bottom-left -rotate-90">
        <div className="flex items-center gap-4 whitespace-nowrap text-xs uppercase tracking-widest text-foreground/40">
          <span>Creative Web Developer</span>
          <div className="w-16 h-px bg-foreground/40" />
        </div>
      </div>
      
      {/* Bottom Scroll Indicator */}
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
        <AmbientParticles />
        <PageContent />
      </div>
    </main>
  );
}