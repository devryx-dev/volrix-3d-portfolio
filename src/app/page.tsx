'use client';

import React from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';

export default function Home() {
  const ROBOT_SCENE_URL =
    'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';

  return (
    <main>
      <div className="relative w-screen h-screen overflow-hidden bg-background">
        <InteractiveRobotSpline
          scene={ROBOT_SCENE_URL}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="w-full max-w-4xl px-4 text-center text-white drop-shadow-lg">
            <h1 className="text-4xl font-bold animate-fade-in font-headline md:text-6xl lg:text-7xl xl:text-8xl">
              This is interactive 3d robot Whobee
            </h1>
          </div>
        </div>
      </div>
    </main>
  );
}
