
'use client';

import React, { Suspense, memo } from 'react';
import Link from 'next/link';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown, Instagram } from 'lucide-react';
import CurvedLoop from '@/components/ui/curved-loop';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const PageContent = memo(() => {
  const ROBOT_SCENE_URL =
    'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';

  return (
    <>
      <div className="absolute top-4 left-4 z-20">
        <h1 className="font-headline text-sm text-primary">
          <span className="text-primary">𝕍𝕆𝕃ℝ𝕀𝕏</span>
        </h1>
      </div>

      <div className="absolute top-0 left-0 right-0 z-20 flex justify-center p-4">
        <AnimeNavBarDemo />
      </div>

      <div className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 z-20 h-full w-16 md:w-24">
        <CurvedLoop
          marqueeText="Design. Code. Animate. Repeat."
          className="fill-primary/40"
        />
      </div>

      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 animate-in fade-in duration-1000">
        <div className="max-w-xs md:max-w-md space-y-4 text-left">
          <h2
            className="font-headline text-4xl md:text-5xl font-bold"
            style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.3)' }}
          >
            Hey, I'm <span className="text-primary">Naeel</span>
          </h2>
          <p
            className="font-headline text-2xl md:text-3xl text-white"
            style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.2)' }}
          >
            - aka <span className="text-primary">𝕍𝕆𝕃ℝ𝕀𝕏</span>
          </p>
          <p
            className="font-headline text-xl md:text-2xl text-foreground/70"
            style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.2)' }}
          >
            Design. Code. Animate. Repeat.
          </p>
          <p className="text-sm md:text-base text-foreground/60 max-w-sm">
            I’m{' '}
            <span
              className="px-1 -mx-1 rounded"
              style={{
                background: 'hsla(var(--primary), 0.4)',
                boxDecorationBreak: 'clone',
                WebkitBoxDecorationBreak: 'clone',
              }}
            >
              passionate
            </span>{' '}
            about creating interactive web experiences that blend design,
            motion, and code. Every project I build tells a story and engages
            users in a unique way.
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

      <div className="absolute bottom-5 right-5 z-20 bg-background hover:bg-primary transition-colors duration-300 rounded-lg p-1 pr-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="link"
                className="text-foreground/60 hover:text-primary-foreground transition-transform duration-200 hover:scale-105"
                asChild
              >
                <Link
                  href="https://www.instagram.com/volrix_0/"
                  target="_blank"
                  aria-label="Follow me on Instagram"
                >
                  <Instagram className="h-5 w-4" />
                  <span>Follow me</span>
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Follow me on Instagram</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-foreground/60 animate-bounce">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </div>
    </>
  );
});
PageContent.displayName = 'PageContent';

const PageLayout = ({ children }: { children: React.ReactNode }) => (
  <main>
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <Suspense fallback={null}>{children}</Suspense>
    </div>
  </main>
);

export default function Home() {
  return (
    <PageLayout>
      <PageContent />
    </PageLayout>
  );
}
