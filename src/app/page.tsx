'use client';

import React, { Suspense, memo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown, Code, Brush, Layers, Instagram, Briefcase, Lightbulb, Rocket, Award, CodeXml } from 'lucide-react';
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
              className="font-headline text-lg md:text-xl text-foreground/70"
              style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.2)' }}
            >
              Design. Code. Animate. Repeat.
            </p>
            <p className="text-lg text-foreground/60 max-w-sm">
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
      <TimelineSection />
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
        <div className="relative flex justify-center items-center h-80 md:h-96">
          <div
            className="w-80 h-80 md:w-96 md:h-96 animate-[float_4s_ease-in-out_infinite]"
            style={{ animationDelay: '1s' }}
          >
            <img
              src="https://i.postimg.cc/BnQ8yPk9/Gemini-Generated-Image-xs4dcbxs4dcbxs4d-(1).png"
              alt="Avatar"
              data-ai-hint="futuristic avatar"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
});
AboutSection.displayName = 'AboutSection';


const TimelineSection = () => {
  const milestones = [
    {
      year: '2018',
      title: 'Started Coding',
      description: 'Began my journey with HTML & CSS, building my first static websites and learning the fundamentals of web structure.',
      icon: CodeXml,
    },
    {
      year: '2020',
      title: 'First Freelance Project',
      description: 'Took on my first client project, delivering a responsive business website and gaining real-world experience.',
      icon: Briefcase,
    },
    {
      year: '2021',
      title: 'Learned React & 3D',
      description: 'Dived deep into React and started experimenting with 3D interactions using libraries like Three.js and React Three Fiber.',
      icon: Lightbulb,
    },
    {
      year: '2023',
      title: 'Built Interactive Portfolios',
      description: 'Focused on creating immersive and animated portfolio websites for creative professionals, pushing the boundaries of web experiences.',
      icon: Rocket,
    },
    {
      year: '2024',
      title: 'Launched Main Portfolio',
      description: 'Launched this portfolio to showcase my skills in creative development, motion design, and interactive 3D graphics.',
      icon: Award,
    },
  ];

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="bg-background py-20 md:py-32 px-4">
      <div className="container mx-auto">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16">
          My <span className="text-primary">Journey</span>
        </h2>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 h-full w-0.5 bg-border"></div>
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                ref={el => cardRefs.current[index] = el}
                className="opacity-0 grid md:grid-cols-[1fr_auto_1fr] items-center gap-8"
              >
                <div className={`md:col-start-1 md:col-end-2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-3 md:text-right'}`}>
                  <div className={`inline-block p-6 rounded-lg bg-card/50 border border-primary/20 hover:scale-105 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 md:ml-auto ${index % 2 === 0 ? '' : 'md:mr-auto'}`}>
                    <h3 className="font-headline text-2xl font-bold text-primary">{milestone.title}</h3>
                    <p className="text-foreground/60 mt-2">{milestone.description}</p>
                  </div>
                </div>

                <div className={`md:col-start-2 md:col-end-3 relative ${index % 2 === 0 ? 'md:order-2' : 'md:order-2'}`}>
                  <div className="absolute top-1/2 -translate-y-1/2 md:static md:transform-none">
                    <div className="bg-primary rounded-full h-12 w-12 flex items-center justify-center -ml-6 md:ml-0">
                      <milestone.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <p className="text-center text-sm font-bold text-primary mt-2 ml-2 md:ml-0">{milestone.year}</p>
                  </div>
                </div>

                <div className={`hidden md:block ${index % 2 === 0 ? 'md:order-3' : 'md:order-1'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};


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
