'use client';

import React, { useState, useEffect } from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown, Briefcase, Mail, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
        },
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
        
        {/* Right Floating Action Buttons */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
          <Button variant="outline" size="icon" className="bg-background/30 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:scale-105 transition-all duration-200 group">
              <Briefcase className="h-5 w-5 text-foreground/80 group-hover:text-primary-foreground transition-colors" />
              <span className="sr-only">View Work</span>
          </Button>
          <Button variant="outline" size="icon" className="bg-background/30 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:scale-105 transition-all duration-200 group">
              <Mail className="h-5 w-5 text-foreground/80 group-hover:text-primary-foreground transition-colors" />
              <span className="sr-only">Contact</span>
          </Button>
           <Button variant="outline" size="icon" className="bg-background/30 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:scale-105 transition-all duration-200 group">
              <FileText className="h-5 w-5 text-foreground/80 group-hover:text-primary-foreground transition-colors" />
              <span className="sr-only">Resume</span>
          </Button>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-foreground/60 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </div>
      </div>
      <style jsx>{`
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

        @keyframes float {
          0% {
            transform: translate(0, 0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(${Math.random() * 60 - 30}px, ${
              Math.random() * 60 - 30
            }px);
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
