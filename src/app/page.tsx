'use client';

import React, { Suspense, memo, useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown, Code, Brush, Layers, Instagram, Briefcase, Lightbulb, Rocket, Award, CodeXml, Smile, GitFork, Star, Monitor, Database, Wind } from 'lucide-react';
import CurvedLoop from '@/components/ui/curved-loop';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { useInView } from 'react-intersection-observer';
import { Progress } from '@/components/ui/progress';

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
              className="font-headline text-xl md:text-2xl text-white"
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

        <div className="absolute bottom-10 right-10 z-20 ">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="link"
                  className="text-primary-foreground bg-black hover:bg-primary transition-colors duration-300 rounded-lg p-1 pr-2"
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
      <SkillsSection />
      <StatsSection />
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
        <div className="relative flex justify-center items-center h-96 md:h-[28rem]">
          <div
            className="w-96 h-96 md:w-[28rem] md:h-[28rem] animate-[float_4s_ease-in-out_infinite]"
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

const SkillsSection = () => {
  const skills = [
    { name: 'React', level: 95, icon: Code },
    { name: 'Three.js / R3F', level: 85, icon: Layers },
    { name: 'Next.js', level: 90, icon: Monitor },
    { name: 'Tailwind CSS', level: 98, icon: Wind },
    { name: 'Figma', level: 80, icon: Brush },
    { name: 'Spline', level: 88, icon: '3D' },
    { name: 'Node.js', level: 75, icon: Database },
    { name: 'Motion Design', level: 92, icon: Rocket },
  ];

  return (
    <section className="bg-background py-20 md:py-24 px-4">
      <div className="container mx-auto">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16">
          My <span className="text-primary">Tech Stack</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillCard = ({ skill }: { skill: { name: string; level: number; icon: React.ElementType | string } }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (inView) {
      // Animate the progress bar when it comes into view
      setTimeout(() => setProgress(skill.level), 300);
    }
  }, [inView, skill.level]);

  return (
    <div
      ref={ref}
      className={cn(
        'p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-primary/20 text-center transition-all duration-500 ease-out',
        'hover:scale-105 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
    >
      <div className="flex items-center justify-center gap-4 mb-4">
        {typeof skill.icon === 'string' ? (
          <span className="font-bold text-primary text-2xl">{skill.icon}</span>
        ) : (
          <skill.icon className="w-8 h-8 text-primary" />
        )}
        <h3 className="font-headline text-xl font-bold text-foreground">{skill.name}</h3>
      </div>
      <Progress value={progress} className="h-2 bg-primary/20" />
      <p className="text-xs text-foreground/50 mt-2 text-right">{skill.level}% Proficiency</p>
    </div>
  );
};

const AnimatedCounter = ({ end, duration = 2 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const stepTime = Math.abs(Math.floor(duration * 1000 / end));
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) {
          clearInterval(timer);
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}</span>;
};

const StatsSection = () => {
  const stats = [
    { number: 6, label: 'Years of Experience', icon: Award },
    { number: 42, label: 'Projects Completed', icon: GitFork },
    { number: 30, label: 'Happy Clients', icon: Smile },
    { number: 99, label: 'Five Star Reviews', icon: Star },
  ];

  return (
    <section className="bg-background py-20 md:py-24 px-4">
      <div className="container mx-auto">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16">
          By The <span className="text-primary">Numbers</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ stat }: { stat: { number: number; label: string; icon: React.ElementType } }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'relative p-8 rounded-lg bg-card/30 backdrop-blur-sm border border-primary/20 text-center transition-all duration-500 ease-out',
        'hover:scale-105 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
    >
      <div className="relative z-10">
        <p className="font-headline text-6xl font-bold text-primary mb-2">
          <AnimatedCounter end={stat.number} />+
        </p>
        <p className="text-foreground/70">{stat.label}</p>
      </div>
       <stat.icon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 text-primary/5 opacity-50 z-0" />
    </div>
  );
};


const TimelineSection = () => {
  const milestones = [
    { year: '2018', title: 'Started Coding', description: 'Began my journey with HTML & CSS, building my first static websites.', icon: CodeXml },
    { year: '2020', title: 'First Freelance Project', description: 'Delivered a responsive business website, gaining real-world experience.', icon: Briefcase },
    { year: '2021', title: 'Learned React & 3D', description: 'Dived into React and started experimenting with Three.js & R3F.', icon: Lightbulb },
    { year: '2023', title: 'Built Interactive Portfolios', description: 'Focused on creating immersive, animated portfolio websites.', icon: Rocket },
    { year: '2024', title: 'Launched Main Portfolio', description: 'Showcasing my skills in creative development and motion design.', icon: Award },
  ];

  const timelineRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const timeline = timelineRef.current;
      if (timeline) {
        const { top, height } = timeline.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        const start = windowHeight;
        const end = -height;
        
        const progress = Math.max(0, Math.min(1, (start - top) / (start - end)));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="bg-background py-20 md:py-32 px-4">
      <div className="container mx-auto">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-24">
          My <span className="text-primary">Journey</span>
        </h2>
        <div ref={timelineRef} className="relative w-full max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-1 h-full bg-border/30">
            <div
              className="w-full bg-primary transition-all duration-100 ease-linear"
              style={{ 
                height: `${scrollProgress * 100}%`,
                boxShadow: '0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary))'
              }}
            />
          </div>

          {/* Milestone Items */}
          <div className="relative flex flex-col gap-y-16">
            {milestones.map((milestone, index) => (
              <TimelineItem
                key={index}
                milestone={milestone}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ milestone, isLeft }: { milestone: any; isLeft: boolean }) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={itemRef}
      className={cn(
        'relative group md:w-1/2',
        isLeft ? 'self-start pr-8 text-right' : 'self-end pl-8 text-left',
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
    >
      {/* Connector Dot */}
      <div className={cn(
        "absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary z-10 border-4 border-background transition-all duration-500",
        isLeft ? 'right-0 -mr-2' : 'left-0 -ml-2',
        'left-0 -ml-2 md:left-auto md:ml-0', // Mobile override
        'group-hover:scale-125'
      )} />

      {/* Card */}
      <div className={cn(
          "w-full p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-primary/20 transition-all duration-300",
          "hover:scale-105 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50",
           isLeft ? 'md:text-right' : 'md:text-left', 'text-left' // Mobile override
      )}>
        <p className="text-sm font-bold text-primary mb-1">{milestone.year}</p>
        <h3 className="font-headline text-2xl font-bold text-foreground">{milestone.title}</h3>
        <p className="text-foreground/70 mt-2">{milestone.description}</p>
        <div className={cn("absolute top-4 text-primary/50 group-hover:text-primary transition-colors", isLeft ? "left-4" : "right-4")}>
          <milestone.icon className="w-6 h-6" />
        </div>
      </div>
    </div>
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
