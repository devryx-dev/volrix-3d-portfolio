'use client';
import React, { useState, useRef, useMemo } from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Code, Cuboid, Server, Wrench, ChevronDown } from 'lucide-react';

// --- Data for the skills section ---
const skillsData = [
  {
    category: 'FRONTEND',
    icon: Code,
    skills: [
      { id: 'react', name: 'React', description: 'Building dynamic, component-based user interfaces with a focus on performance and maintainability.' },
      { id: 'nextjs', name: 'Next.js', description: 'Leveraging server-side rendering and static site generation for fast, SEO-friendly web applications.' },
      { id: 'typescript', name: 'TypeScript', description: 'Enhancing code quality and developer experience by adding static types to JavaScript.' },
      { id: 'tailwind', name: 'Tailwind CSS', description: 'Rapidly building modern, responsive designs with a utility-first CSS framework.' },
    ],
  },
  {
    category: '3D & INTERACTION',
    icon: Cuboid,
    skills: [
      { id: 'threejs', name: 'Three.js', description: 'Creating complex 3D scenes and animations from scratch, with a deep understanding of its core concepts.' },
      { id: 'r3f', name: 'React Three Fiber', description: 'Using a declarative, component-based approach to build performant 3D experiences in React.' },
      { id: 'gsap', name: 'GSAP', description: 'Orchestrating high-performance, complex animations and interactive timelines.' },
      { id: 'spline', name: 'Spline', description: 'Integrating and extending interactive 3D scenes built in Spline for rapid prototyping.' },
    ],
  },
  {
    category: 'BACKEND & LOGIC',
    icon: Server,
    skills: [
      { id: 'firebase', name: 'Firebase', description: 'Utilizing Firebase for real-time databases, authentication, and serverless functions to build full-stack apps.' },
      { id: 'rest', name: 'REST APIs', description: 'Designing, consuming, and integrating RESTful services for seamless data flow.' },
      { id: 'auth', name: 'Authentication', description: 'Implementing secure authentication flows using tokens and third-party providers.' },
      { id: 'state', name: 'State Management', description: 'Architecting scalable state solutions using hooks, context, and external libraries.' },
    ],
  },
  {
    category: 'TOOLS & WORKFLOW',
    icon: Wrench,
    skills: [
      { id: 'git', name: 'Git & GitHub', description: 'Managing version control and collaborative development with industry-standard practices.' },
      { id: 'figma', name: 'Figma', description: 'Translating complex design systems from Figma into pixel-perfect, responsive code.' },
      { id: 'vscode', name: 'VS Code', description: 'Optimizing development workflow with a customized, efficient coding environment.' },
      { id: 'perf', name: 'Performance', description: 'Auditing and optimizing web performance through code-splitting, lazy loading, and asset optimization.' },
    ],
  },
];

// --- Reusable Skill Card Component ---
const SkillCard = React.memo(({ skill, isDimmed, onMouseEnter, onMouseLeave }: {
  skill: { id: string; name: string; description: string; };
  isDimmed: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25;
    const y = (e.clientY - top - height / 2) / 25;
    card.style.setProperty('--rotate-x', `${-y}deg`);
    card.style.setProperty('--rotate-y', `${x}deg`);
  };

  const handleMouseLeave = () => {
    onMouseLeave();
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--rotate-x', '0deg');
    card.style.setProperty('--rotate-y', '0deg');
  };

  return (
    <AccordionItem value={skill.id} className="border-none">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          'skill-card-container group relative rounded-xl border border-white/10 p-4 transition-all duration-300 ease-out',
          isDimmed ? 'opacity-30 blur-sm' : 'opacity-100 blur-0',
          'hover:!opacity-100 hover:!blur-0'
        )}
      >
        <div className="animated-border"></div>
        <AccordionTrigger className="w-full text-left p-0 hover:no-underline">
          <div className="flex w-full items-center justify-between">
            <span className="font-medium text-foreground">{skill.name}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
          </div>
        </AccordionTrigger>
        <AccordionContent className="pt-4 text-sm text-muted-foreground">
          {skill.description}
        </AccordionContent>
      </div>
    </AccordionItem>
  );
});
SkillCard.displayName = 'SkillCard';

// --- Skill Category Component ---
const SkillCategory = ({ category, onSkillHover }: {
  category: typeof skillsData[0];
  onSkillHover: (skillId: string | null) => void;
}) => {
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
    >
      <div className="flex items-center gap-3 mb-4">
        <category.icon className="w-5 h-5 text-primary" />
        <h3 className="font-headline text-xl font-bold tracking-wider uppercase text-foreground">
          {category.category}
        </h3>
      </div>
      <Accordion type="single" collapsible className="w-full space-y-4">
        {category.skills.map((skill) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            isDimmed={onSkillHover.toString().includes('hoveredSkill') && onSkillHover.toString().includes(skill.id) === false}
            onMouseEnter={() => onSkillHover(skill.id)}
            onMouseLeave={() => onSkillHover(null)}
          />
        ))}
      </Accordion>
    </div>
  );
};


// --- Main Skills Section Component ---
export const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categoriesInView = useMemo(() => skillsData.map((_, i) => ({
      ref: React.createRef<HTMLDivElement>(),
      inView: false
  })), []);
  
  return (
    <section id="skills" className="bg-background py-20 md:py-32 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            Technical <span className="text-primary">Arsenal</span>
          </h2>
          <p className="text-foreground/70 mt-4 text-lg max-w-2xl mx-auto">
            Engineering immersive and performant digital experiences from concept to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {skillsData.map((category, index) => (
            <div
              key={category.category}
              style={{ transitionDelay: `${index * 100}ms` }}
              className="w-full"
            >
              <SkillCategory 
                category={category}
                onSkillHover={setHoveredSkill}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
