'use client';
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle,
  Cpu,
  Target,
  Trophy,
  ExternalLink,
  CodeXml,
  Wind,
  Component,
  Database,
  RectangleHorizontal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const caseStudyData = {
  title: 'SyllabiQ',
  description: 'An AI-powered platform to generate and manage academic syllabi, simplifying curriculum design for educators.',
  problem: 'Creating detailed, compliant, and engaging syllabi is a time-consuming manual process for educators, leading to inconsistency and burnout.',
  challenge: 'The core challenge was to engineer a system that could generate high-quality, contextually relevant academic content while providing educators with an intuitive interface to edit and personalize the AI\'s output seamlessly.',
  solution: 'We developed a Next.js application with a modular architecture. A custom generative AI service was integrated to produce structured syllabus content. The front-end features a real-time React-based editor that allows for granular control, and Firebase was used for user authentication and data persistence.',
  results: 'The platform successfully reduced the time to create a comprehensive syllabus from hours to minutes, receiving acclaim for its intuitive design and the high quality of its generated content in early trials.',
  techStack: [
    { name: 'React', icon: Component },
    { name: 'Next.js', icon: RectangleHorizontal },
    { name: 'TypeScript', icon: CodeXml },
    { name: 'Tailwind CSS', icon: Wind },
    { name: 'Firebase', icon: Database },
  ],
  links: {
    live: 'https://syllabiq.in',
    github: 'https://github.com/deathfire1245/syllabiq',
    lor: 'https://1drv.ms/w/c/fd0ec6955590767c/IQA0a-vbzTImR4qRDlD4KcmpAeF6-w99bMYLGuL6e4GL1-M?e=Wl7DSc',
  },
  image: {
    src: 'https://picsum.photos/seed/case-study/800/600',
    alt: 'AI generating a syllabus document on a futuristic interface',
    hint: 'AI document'
  }
};

const InfoPanel = ({ icon: Icon, title, text }: { icon: React.ElementType, title: string, text: string }) => {
  return (
    <div className="relative rounded-lg bg-card/30 p-4 border border-primary/10">
      <div className="flex items-start gap-4">
        <Icon className="h-6 w-6 text-primary mt-1 shrink-0" />
        <div>
          <h4 className="font-headline text-lg font-bold text-foreground">{title}</h4>
          <p className="text-sm text-foreground/70 mt-1">{text}</p>
        </div>
      </div>
    </div>
  );
};


const ImagePanel = () => {
    const cardRef = React.useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { currentTarget: target } = e;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const width = rect.width;
        const height = rect.height;

        const rotateX = (y - height / 2) / (height / 2) * -4;
        const rotateY = (x - width / 2) / (width / 2) * 4;

        target.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    };

    const handleMouseLeave = () => {
        if(cardRef.current) {
            cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        }
    };
  
    return (
        <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative w-full aspect-[4/3] rounded-2xl border border-primary/20 bg-card/50 p-2 backdrop-blur-sm transition-all duration-300 ease-out"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <div 
                className="absolute inset-2 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    backgroundImage: 'linear-gradient(hsla(var(--primary), 0.1) 1px, transparent 1px), linear-gradient(to right, hsla(var(--primary), 0.1) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                    animation: 'flowing-grid 5s linear infinite',
                }}
            />
            <Image
                src={caseStudyData.image.src}
                alt={caseStudyData.image.alt}
                data-ai-hint={caseStudyData.image.hint}
                width={800}
                height={600}
                className="relative rounded-lg w-full h-full object-cover z-10"
                style={{ transform: 'translateZ(20px)' }}
            />
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-colors duration-300 group-hover:border-primary/50" />
        </div>
    )
}

export const CaseStudySection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="case-study" ref={ref} className="bg-background py-20 md:py-32 px-4 overflow-hidden">
      <div className={cn(
          "container mx-auto transition-all duration-1000 ease-out",
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      )}>
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">
            Case Study <span className="text-primary">Spotlight</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
            A deep dive into a signature project that merges AI, design, and engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Panel - Image */}
          <div className="lg:sticky top-24">
             <ImagePanel />
          </div>

          {/* Right Panel - Content */}
          <div className="space-y-8">
            <div>
              <h3 className="font-headline text-4xl font-bold text-primary">{caseStudyData.title}</h3>
              <p className="mt-2 text-lg text-foreground/80">{caseStudyData.description}</p>
            </div>
            
            <div className="space-y-4">
              <InfoPanel icon={AlertTriangle} title="The Problem" text={caseStudyData.problem} />
              <InfoPanel icon={Target} title="The Challenge" text={caseStudyData.challenge} />
              <InfoPanel icon={CheckCircle} title="The Solution" text={caseStudyData.solution} />
              <InfoPanel icon={Trophy} title="The Results" text={caseStudyData.results} />
            </div>

            <div>
              <h4 className="font-headline text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary"/>
                Tech Stack & Tools
              </h4>
              <div className="flex flex-wrap gap-3">
                {caseStudyData.techStack.map(tech => (
                  <div key={tech.name} className="flex items-center gap-2 rounded-full border border-primary/20 bg-card/50 px-3 py-1.5 hover:bg-primary/20 transition-colors cursor-default">
                    <tech.icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="flex-grow md:flex-grow-0">
                    <Link href={caseStudyData.links.live} target="_blank">
                        View Live Project <ExternalLink className="ml-2"/>
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-card/50 hover:bg-primary/20 border-primary/30 hover:text-primary-foreground transition-colors flex-grow md:flex-grow-0">
                    <Link href={caseStudyData.links.github} target="_blank">
                        View GitHub <ExternalLink className="ml-2"/>
                    </Link>
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
