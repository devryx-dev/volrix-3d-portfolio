'use client';

import React,
{ Suspense, memo, useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { AnimeNavBarDemo } from '@/components/blocks/anime-navbar-demo';
import { ArrowDown, Code, Brush, Layers, Instagram, Briefcase, Lightbulb, Rocket, Award, CodeXml, Smile, GitFork, Star, BrainCircuit, PencilRuler, BotMessageSquare, Github, ExternalLink } from 'lucide-react';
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
import { AnimatedCubes } from '@/components/blocks/animated-cubes';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


const PageContent = memo(() => {
  const ROBOT_SCENE_URL =
    'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';
  
  const aboutSectionRef = useRef<HTMLDivElement>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [highlightedPhaseId, setHighlightedPhaseId] = useState<string | null>(null);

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
      <StatsSection activeTag={activeTag} setActiveTag={setActiveTag} />
      <GrowthTimelineSection activeTag={activeTag} highlightedPhaseId={highlightedPhaseId} />
      <FeaturedProjectsSection setHighlightedPhaseId={setHighlightedPhaseId} />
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
      className="relative bg-gradient-to-b from-[#121214] to-background py-20 md:py-32 px-4 overflow-hidden"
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
        <div className="relative flex items-center justify-center h-full min-h-[300px] md:min-h-0">
          <AnimatedCubes />
        </div>
      </div>
    </section>
  );
});
AboutSection.displayName = 'AboutSection';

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

const stats = [
    { number: 3, label: 'Years Learning', icon: BrainCircuit, tag: 'learning' },
    { number: 5, label: 'Projects Built', icon: Rocket, tag: 'projects' },
    { number: 10, label: 'APIs & Logic', icon: GitFork, tag: 'backend' },
    { number: 8, label: 'Experiments & 3D', icon: BotMessageSquare, tag: 'experiments' },
];

const StatsSection = ({ activeTag, setActiveTag }: { activeTag: string | null; setActiveTag: (tag: string | null) => void }) => {
    const handleStatClick = (tag: string) => {
        if (activeTag === tag) {
            setActiveTag(null); // Deselect if already active
        } else {
            setActiveTag(tag);
        }
    };
    
    return (
        <section className="bg-background py-20 md:py-24 px-4">
            <div className="container mx-auto">
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16">
                    My Journey, by the <span className="text-primary">Numbers</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <StatCard 
                            key={index} 
                            stat={stat} 
                            isActive={activeTag === stat.tag} 
                            onClick={() => handleStatClick(stat.tag)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const StatCard = ({ stat, isActive, onClick }: { stat: any; isActive: boolean; onClick: () => void }) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <div
            ref={ref}
            onClick={onClick}
            className={cn(
                'relative text-center p-8 bg-card/30 backdrop-blur-sm rounded-lg border border-primary/20 transition-all duration-300 ease-out group cursor-pointer',
                'hover:scale-105 hover:shadow-primary/20 hover:shadow-lg hover:border-primary/50',
                isActive ? 'scale-105 shadow-primary/20 shadow-lg border-primary/50' : 'hover:scale-105',
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
        >
            <div className="relative z-10">
                <p className="font-headline text-6xl font-bold text-primary mb-2">
                    <AnimatedCounter end={stat.number} />+
                </p>
                <p className="text-foreground/70">{stat.label}</p>
            </div>
            <stat.icon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 text-primary/5 opacity-50 z-0 transition-opacity duration-300 group-hover:opacity-20" />
        </div>
    );
};


const milestones = [
  {
    id: 'phase-2022',
    phase: '2022: The Foundation',
    identity: 'From Consumer to Creator',
    description: 'Started my journey with fundamental web technologies, building my first static websites and learning the core principles of design.',
    learnings: ['Mastered HTML & CSS', 'Understood Responsive Design', 'Built First Static Sites'],
    icon: CodeXml,
    tags: ['learning'],
  },
  {
    id: 'phase-2023',
    phase: '2023: Dynamic Logic & React',
    identity: 'From Static Pages to Interactive Apps',
    description: 'Dived into JavaScript and React, bringing websites to life with dynamic content and backend logic.',
    learnings: ['Learned JavaScript Deeply', 'Mastered React & Hooks', 'Consumed REST APIs'],
    icon: GitFork,
    tags: ['learning', 'backend', 'projects'],
  },
  {
    id: 'phase-2024',
    phase: '2024: The 3rd Dimension',
    identity: 'From 2D Interfaces to 3D Experiences',
    description: 'Began exploring Three.js and React Three Fiber to create immersive, interactive 3D web experiences.',
    learnings: ['Learned Basics of Three.js', 'Created 3D Visualizations', 'Integrated 3D with UI'],
    icon: BotMessageSquare,
    tags: ['learning', 'experiments'],
  },
  {
    id: 'phase-present',
    phase: 'Present: Full-Stack Creativity',
    identity: 'From Developer to Digital Craftsman',
    description: 'Combining frontend, backend, and creative tech to build complete, story-driven digital products.',
    learnings: ['Launched Main Portfolio', 'Building Full-Stack Apps', 'Focusing on Motion & UX'],
    icon: Award,
    tags: ['projects', 'backend', 'design', 'experiments'],
  },
];


const GrowthTimelineSection = ({ activeTag, highlightedPhaseId }: { activeTag: string | null, highlightedPhaseId: string | null }) => {
    const timelineRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const timeline = timelineRef.current;
            if (timeline) {
                const { top, height } = timeline.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                const totalScrollableHeight = windowHeight + height - (windowHeight * 0.2); // Stop 20% from top
                const currentScroll = windowHeight - top;
                const progress = Math.max(0, Math.min(1, currentScroll / totalScrollableHeight));

                setScrollProgress(progress);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (activeTag) {
            const firstMatchingElement = document.querySelector(`[data-tags*="${activeTag}"]`);
            firstMatchingElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [activeTag]);

    return (
        <section className="bg-background py-20 md:py-32 px-4">
            <div className="container mx-auto">
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-24">
                    My <span className="text-primary">Growth Path</span>
                </h2>
                <div ref={timelineRef} className="relative w-full max-w-4xl mx-auto">
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 w-1 h-full bg-border/30">
                        <div
                            className="w-full bg-primary transition-all duration-100 ease-linear"
                            style={{
                                height: `${scrollProgress * 100}%`,
                                boxShadow: '0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary))'
                            }}
                        />
                    </div>
                    <div className="relative flex flex-col gap-y-16">
                        {milestones.map((milestone, index) => (
                            <TimelineItem
                                key={milestone.id}
                                milestone={milestone}
                                isLeft={index % 2 === 0}
                                activeTag={activeTag}
                                isHighlighted={highlightedPhaseId === milestone.id}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const TimelineItem = ({ milestone, isLeft, activeTag, isHighlighted }: { milestone: any; isLeft: boolean; activeTag: string | null; isHighlighted: boolean; }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

    const isFiltered = activeTag && !milestone.tags.includes(activeTag);

    return (
        <div
            ref={ref}
            data-tags={milestone.tags.join(' ')}
            data-phase-id={milestone.id}
            className={cn(
                'relative group md:w-1/2',
                isLeft ? 'md:self-start md:pr-8 md:text-right' : 'md:self-end md:pl-8 md:text-left',
                'self-start pl-8 text-left', // Mobile override
                'transition-all duration-500 ease-out',
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                isFiltered ? 'opacity-30' : 'opacity-100',
                isHighlighted ? 'opacity-100 scale-105' : ''
            )}
        >
            <div className={cn(
                "absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary z-10 border-4 border-background transition-all duration-500",
                isLeft ? 'md:right-0 md:-mr-2' : 'md:left-0 md:-ml-2',
                'left-0 -ml-2', // Mobile override
                (!isFiltered || isHighlighted) && 'group-hover:scale-125',
                 isHighlighted && 'scale-150 shadow-lg shadow-primary/50'
            )} />

            <div className={cn(
                "w-full p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-primary/20 transition-all duration-300",
                (!isFiltered || isHighlighted) && "hover:scale-105 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50",
                 isHighlighted && "shadow-lg shadow-primary/20 border-primary/50",
                isLeft ? 'md:text-right' : 'md:text-left', 'text-left' // Mobile override
            )}>
                <p className="text-sm font-bold text-primary mb-1">{milestone.phase}</p>
                <h3 className="font-headline text-2xl font-bold text-foreground">{milestone.identity}</h3>
                <p className="text-foreground/70 mt-2 text-sm">{milestone.description}</p>
                
                <div className={cn(
                    "mt-4 flex flex-wrap gap-2",
                    isLeft ? 'md:justify-end' : 'md:justify-start',
                    'justify-start' // Mobile override
                )}>
                    {milestone.learnings.map((learning: string, i: number) => (
                        <span key={i} className="text-xs bg-primary/10 text-primary-foreground/80 px-2 py-1 rounded-full">{learning}</span>
                    ))}
                </div>

                <div className={cn("absolute top-4 text-primary/50 group-hover:text-primary transition-colors", isLeft ? "left-4" : "right-4")}>
                  <milestone.icon className="w-6 h-6" />
                </div>
            </div>
        </div>
    );
};

const projects = [
  {
    id: 'proj-1',
    phaseId: 'phase-2023',
    title: 'Interactive Data Dashboard',
    summary: 'A real-time data visualization platform for a fintech startup, built with React and D3.',
    problem: 'Clients needed a way to instantly understand complex financial data streams.',
    approach: [
      'Designed a modular component system for reusable charts.',
      'Integrated a WebSocket API for live data updates.',
      'Focused on performance optimization to handle large datasets smoothly.',
    ],
    result: 'Reduced time-to-insight for clients by 60% and received praise for the intuitive UI.',
    tech: ['React', 'D3.js', 'TypeScript', 'Node.js'],
    links: { live: '#', github: '#' },
    image: '/project1.jpg',
  },
  {
    id: 'proj-2',
    phaseId: 'phase-2024',
    title: 'Immersive 3D Product Configurator',
    summary: 'A web-based 3D tool allowing users to customize and view products in augmented reality.',
    problem: 'A furniture company wanted to bridge the gap between online browsing and in-store experience.',
    approach: [
      'Utilized React Three Fiber for efficient 3D rendering.',
      'Implemented WebXR for the augmented reality viewing mode.',
      'Built a custom backend to manage 3D models and textures.',
    ],
    result: 'Increased online conversion rates by 35% and was featured in a major design publication.',
    tech: ['React Three Fiber', 'Three.js', 'WebXR', 'Blender'],
    links: { live: '#', github: '#' },
    image: '/project2.jpg',
  },
];


const FeaturedProjectsSection = ({ setHighlightedPhaseId }: { setHighlightedPhaseId: (id: string | null) => void }) => {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const handleToggle = (projectId: string, phaseId: string) => {
    if (expandedProjectId === projectId) {
      setExpandedProjectId(null);
      setHighlightedPhaseId(null);
    } else {
      setExpandedProjectId(projectId);
      setHighlightedPhaseId(phaseId);
    }
  };
  
  return (
    <section className="bg-background py-20 md:py-32 px-4">
      <div className="container mx-auto">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16">
          Featured <span className="text-primary">Creations</span>
        </h2>
        <div className="max-w-4xl mx-auto space-y-8">
          <Accordion type="single" collapsible className="w-full" value={expandedProjectId || undefined} onValueChange={(value) => {
            const project = projects.find(p => p.id === value);
            if (project) {
              handleToggle(project.id, project.phaseId);
            } else if (expandedProjectId) {
              const oldProject = projects.find(p => p.id === expandedProjectId);
              if (oldProject) handleToggle(oldProject.id, oldProject.phaseId);
            }
          }}>
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }: { project: any }) => {
  return (
    <AccordionItem value={project.id} className="border-b-0">
      <AccordionTrigger className="w-full text-left bg-card/30 backdrop-blur-sm rounded-lg border border-primary/20 p-6 hover:no-underline hover:border-primary/50 transition-all duration-300 group [&[data-state=open]>div>svg]:rotate-180">
        <div className="flex justify-between items-center w-full">
          <div>
            <p className="text-xs text-primary font-semibold uppercase tracking-wider">
              Built during: {milestones.find(m => m.id === project.phaseId)?.phase}
            </p>
            <h3 className="font-headline text-2xl font-bold text-foreground mt-1">
              {project.title}
            </h3>
            <p className="text-foreground/70 mt-2 text-sm max-w-2xl">{project.summary}</p>
          </div>
          <div className="p-2 rounded-full bg-background ml-4">
            <ArrowDown className="h-5 w-5 text-primary transition-transform duration-300" />
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="p-6 bg-card/10 rounded-b-lg border-x border-b border-primary/20 -mt-2">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-headline font-bold text-lg text-primary">Problem</h4>
            <p className="text-foreground/80 mt-2 text-sm">{project.problem}</p>
            <h4 className="font-headline font-bold text-lg text-primary mt-6">Approach</h4>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-foreground/80">
              {project.approach.map((item: string, i: number) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div>
             <h4 className="font-headline font-bold text-lg text-primary">Result</h4>
            <p className="text-foreground/80 mt-2 text-sm">{project.result}</p>
            <h4 className="font-headline font-bold text-lg text-primary mt-6">Tech Stack</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tech.map((tech: string, i: number) => (
                <span key={i} className="text-xs bg-primary/10 text-primary-foreground/80 px-2 py-1 rounded-full">{tech}</span>
              ))}
            </div>
            <div className="flex gap-4 mt-6">
               <Button asChild variant="outline" size="sm">
                  <Link href={project.links.github} target="_blank">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href={project.links.live} target="_blank">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Site
                  </Link>
                </Button>
            </div>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}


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
