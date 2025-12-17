'use client';

import React, { useState, useEffect } from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown } from 'lucide-react';

interface Particle {
  id: number;
  style: React.CSSProperties;
}

const AmbientParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        style: {
          width: `${Math.random() * 3 + 1}px`,
          height: `${Math.random() * 3 + 1}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animation: `float ${
            Math.random() * 20 + 10
          }s ease-in-out infinite`,
          animationDelay: `${Math.random() * -30}s`,
          '--tw-translate-x': `${Math.random() * 60 - 30}px`,
          '--tw-translate-y': `${Math.random() * 60 - 30}px`,
        } as React.CSSProperties,
      }));
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute bg-primary/20 rounded-full"
          style={p.style}
        />
      ))}
    </div>
  );
};


export default function Home() {
  const ROBOT_SCENE_URL =
    'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';

  return (
    <main>
      <div className="relative w-screen h-screen overflow-hidden bg-background">
        <div className="absolute top-4 left-4 z-20">
            <h1 className="group font-headline text-4xl md:text-5xl font-extrabold tracking-tighter relative">
              <span className="bg-gradient-to-r from-purple-500 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Volrix
              </span>
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-teal-400 to-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-x-0 group-hover:scale-x-100 origin-left"></span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-teal-400 to-cyan-400 rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
            </h1>
        </div>

        {/* Ambient Particles */}
        <AmbientParticles />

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
      </div>
      <style jsx global>{`
        @keyframes float {
          0% {
            transform: translate(0, 0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(var(--tw-translate-x), var(--tw-translate-y));
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion) {
          [style*='animation'] {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}
