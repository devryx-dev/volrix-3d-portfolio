'use client';

import React from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';

export default function Home() {
  const ROBOT_SCENE_URL =
    'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';

  return (
    <main>
      <div className="relative w-screen h-screen overflow-hidden bg-background">
        <div className="absolute top-0 left-0 right-0 z-20 flex justify-center p-4">
          <AnimeNavBarDemo />
        </div>
        <InteractiveRobotSpline
          scene={ROBOT_SCENE_URL}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="w-full max-w-4xl px-4 text-center text-white drop-shadow-lg">
            <h1 className="text-5xl md:text-7xl font-bold font-headline text-shadow-lg">
              Volrix
            </h1>
            <p className="mt-4 text-lg md:text-2xl text-foreground/80">
              Crafting Digital Experiences, One Line of Code at a Time.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
