'use client';
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';
import {
  Code,
  Cuboid,
  Server,
  Wrench,
  Component,
  RectangleHorizontal,
  CodeXml,
  Wind,
  Box,
  Zap,
  BoxSelect,
  Database,
  ShieldCheck,
  Layers,
  GitFork,
  PenTool,
  GaugeCircle,
} from 'lucide-react';

const skillsData = [
  {
    category: 'FRONTEND',
    icon: Code,
    skills: [
      { name: 'React', icon: Component },
      { name: 'Next.js', icon: RectangleHorizontal },
      { name: 'TypeScript', icon: CodeXml },
      { name: 'Tailwind CSS', icon: Wind },
    ],
  },
  {
    category: '3D & INTERACTION',
    icon: Cuboid,
    skills: [
      { name: 'Three.js', icon: Cuboid },
      { name: 'React Three Fiber', icon: Box },
      { name: 'GSAP', icon: Zap },
      { name: 'Spline', icon: BoxSelect },
    ],
  },
  {
    category: 'BACKEND & LOGIC',
    icon: Server,
    skills: [
      { name: 'Firebase', icon: Database },
      { name: 'REST APIs', icon: Server },
      { name: 'Authentication', icon: ShieldCheck },
      { name: 'State Management', icon: Layers },
    ],
  },
  {
    category: 'TOOLS & WORKFLOW',
    icon: Wrench,
    skills: [
      { name: 'Git & GitHub', icon: GitFork },
      { name: 'Figma', icon: PenTool },
      { name: 'VS Code', icon: Code },
      { name: 'Performance', icon: GaugeCircle },
    ],
  },
];

const SkillCard = ({ skill, index }: { skill: { name: string; icon: React.ElementType }; index: number }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const width = rect.width;
    const height = rect.height;

    const rotateX = (y - height / 2) / (height / 2) * -10;
    const rotateY = (x - width / 2) / (width / 2) * 10;

    target.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative flex h-32 flex-col items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-card/30 p-4 text-center backdrop-blur-sm transition-all duration-300 ease-out',
        'hover:shadow-lg hover:shadow-primary/20',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      )}
      style={{
        transitionDelay: `${index * 50}ms`,
        transformStyle: 'preserve-3d',
      }}
    >
      <div 
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
            backgroundImage: 'linear-gradient(hsla(var(--primary), 0.1) 1px, transparent 1px), linear-gradient(to right, hsla(var(--primary), 0.1) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            animation: 'flowing-grid 5s linear infinite',
        }}
      />
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-colors duration-300 group-hover:border-primary/50"></div>
      
      <div style={{ transform: 'translateZ(20px)' }}>
        <skill.icon className="h-8 w-8 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
      </div>
      <p className="font-medium text-foreground transition-colors duration-300 group-hover:text-primary-foreground" style={{ transform: 'translateZ(30px)' }}>
        {skill.name}
      </p>
    </div>
  );
};

const SkillCategory = ({ category, categoryIndex }: { category: typeof skillsData[0]; categoryIndex: number }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      )}
      style={{ transitionDelay: `${categoryIndex * 150}ms` }}
    >
      <div className="mb-6 flex items-center justify-center gap-3 md:justify-start">
        <category.icon className="h-6 w-6 text-primary" />
        <h3 className="font-headline text-xl font-bold tracking-wider text-foreground">
          {category.category}
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {category.skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </div>
  );
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="bg-transparent py-20 md:py-32 px-4">
      <div className="container mx-auto">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">
            Technical <span className="text-primary">Arsenal</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
            Engineering immersive and performant digital experiences from concept to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 md:gap-8">
          {skillsData.map((category, index) => (
            <SkillCategory key={category.category} category={category} categoryIndex={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
