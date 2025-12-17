'use client';

import React, { Suspense, memo, useRef } from 'react';
import Link from 'next/link';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown, Code, Brush, Layers, Instagram } from 'lucide-react';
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
  
  const aboutSectionRef = useRef<HTMLDivElement>(null);

  const handleScrollDown = () => {
    aboutSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div id="home" className="relative w-screen h-screen overflow-hidden bg-black">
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
          <div className="max-w-xs md:max-w-md space-y-2 text-left">
            <h2
              className="font-headline text-4xl md:text-5xl font-bold"
              style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.3)' }}
            >
              Hey, I'm <span className="text-primary">Naeel</span>
            </h2>
            <p
              className="font-headline text-xl md:text-2xl text-white"
              style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.2)' }}
            >
              - aka <span className="text-primary">𝕍𝕆𝕃ℝ𝕀𝕏</span>
            </p>
            <p
              className="font-headline text-md md:text-lg text-foreground/70"
              style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.2)' }}
            >
              Design. Code. Animate. Repeat.
            </p>
            <p className="text-sm text-foreground/60 max-w-sm">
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

        <div className="absolute bottom-10 right-10 z-20 bg-black hover:bg-primary transition-colors duration-300 rounded-lg p-1 pr-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="link"
                  className="text-primary-foreground transition-transform duration-200 hover:scale-105"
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

        <button
          onClick={handleScrollDown}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-foreground/60 animate-bounce hover:text-primary transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </button>
      </div>
      <AboutSection ref={aboutSectionRef} />
    </>
  );
});
PageContent.displayName = 'PageContent';

const AboutSection = React.forwardRef<HTMLDivElement>((props, ref) => {
  const skills = [
    { icon: Code, text: 'Frontend' },
    { icon: Brush, text: 'Design' },
    { icon: Layers, text: 'Motion' },
    { icon: '3D', text: '3D Interactions' },
  ];

  return (
    <section
      ref={ref}
      className="relative bg-gradient-to-b from-[#121214] to-background py-20 md:py-32 px-4"
    >
      <div className="container mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            Turning Ideas Into
            <span className="text-primary"> Interactive Experiences</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            I'm a creative developer who thrives at the intersection of design
            and technology. With a keen eye for aesthetics and a passion for
            clean code, I build digital products that are not only beautiful
            but also intuitive and performant. My goal is to craft experiences
            that leave a lasting impression.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-card/50 border border-primary/20 rounded-full px-4 py-2 group hover:bg-primary/20 hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                {typeof skill.icon === 'string' ? (
                  <span className="font-bold text-primary text-xl group-hover:text-primary-foreground">
                    {skill.icon}
                  </span>
                ) : (
                  <skill.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                )}
                <span className="font-medium text-foreground group-hover:text-primary-foreground">
                  {skill.text}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex justify-center items-center h-80 md:h-full">
          <div
            className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-primary/20 animate-[float_4s_ease-in-out_infinite]"
            style={{ animationDelay: '1s' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent rounded-full" />
            <img
              src="https://i.postimg.cc/sDWKXqgR/Gemini-Generated-Image-xs4dcbxs4dcbxs4d.png"
              alt="Avatar"
              data-ai-hint="futuristic avatar"
              className="w-full h-full object-cover rounded-full p-2 border-2 border-primary/50"
            />
          </div>
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-accent/10 rounded-full filter blur-xl animate-[float_5s_ease-in-out_infinite]" />
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/10 rounded-full filter blur-2xl animate-[float_6s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
});
AboutSection.displayName = 'AboutSection';

const PageLayout = ({ children }: { children: React.ReactNode }) => (
  <main>
    <Suspense fallback={null}>{children}</Suspense>
  </main>
);

export default function Home() {
  return (
    <PageLayout>
      <PageContent />
    </PageLayout>
  );
}
