'use client';
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';
import { Github, Mail, UserSquare, GraduationCap, Building, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const ResumePanel = () => {
    const cardRef = React.useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { currentTarget: target } = e;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const width = rect.width;
        const height = rect.height;

        const rotateX = (y - height / 2) / (height / 2) * -6;
        const rotateY = (x - width / 2) / (width / 2) * 6;

        target.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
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
            className="group relative w-full max-w-4xl rounded-3xl border border-primary/10 bg-card/20 p-8 backdrop-blur-xl transition-all duration-300 ease-out"
            style={{
                transformStyle: 'preserve-3d',
                boxShadow: '0 40px 60px -20px rgba(0,0,0,0.4)'
            }}
        >
            {/* Animated Border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                 style={{ 
                    backgroundImage: `linear-gradient(to right, hsl(var(--primary)), hsl(var(--secondary)))`,
                    mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
                    maskComposite: 'exclude',
                    backgroundSize: '200% 200%',
                    animation: 'animated-gradient-border 4s linear infinite',
                 }}
            />

            <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
                {/* Header */}
                <div className="text-center">
                    <h3 className="font-headline text-5xl font-bold">Naeel</h3>
                    <p className="mt-1 text-lg text-foreground/70">Web Developer</p>
                    <p className="mt-2 text-primary">An early-career developer passionate about engineering scalable and interactive web systems.</p>
                </div>

                {/* Summary */}
                <p className="mt-8 text-center text-foreground/80 max-w-2xl mx-auto" style={{ transform: 'translateZ(40px)' }}>
                    As a startup Co-Founder & CTO, I merge technical curiosity with an entrepreneurial mindset. My focus is on building immersive, performant 3D experiences and robust back-end systems, driving projects from concept to deployment with a keen eye for interactive engineering.
                </p>

                {/* Info Grid */}
                <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-6 text-sm" style={{ transform: 'translateZ(60px)' }}>
                    <InfoItem icon={Github} label="GitHub" value="deathfire1245" href="https://github.com/deathfire1245" />
                    <InfoItem icon={Mail} label="Email" value="mnaeel381@gmail.com" href="mailto:mnaeel381@gmail.com" />
                    <InfoItem icon={UserSquare} label="Discord/IG" value="volrix_0" />
                    <InfoItem icon={Building} label="Role" value="Co-Founder & CTO" />
                    <InfoItem icon={GraduationCap} label="Education" value="Active Learner, CompSci" />
                </div>
                
                {/* LOR Section */}
                <div className="mt-10 border-t border-primary/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ transform: 'translateZ(80px)' }}>
                    <div>
                        <h4 className="font-bold text-foreground">Letter of Recommendation</h4>
                        <p className="text-sm text-foreground/60">From Beschi Capital Pvt Ltd, attesting to professional capability and work ethic.</p>
                    </div>
                    <Button asChild variant="outline" className="bg-card/50 hover:bg-primary/20 border-primary/30 hover:text-primary-foreground transition-colors shrink-0">
                        <Link href="https://1drv.ms/w/c/fd0ec6955590767c/IQA0a-vbzTImR4qRDlD4KcmpAeF6-w99bMYLGuL6e4GL1-M?e=Wl7DSc" target="_blank">
                            View LOR <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};

const InfoItem = ({ icon: Icon, label, value, href }: { icon: React.ElementType, label: string, value: string, href?: string }) => {
    const content = (
        <div className="flex items-center gap-3 group/info-item">
            <Icon className="h-5 w-5 text-primary/70 group-hover/info-item:text-primary transition-colors" />
            <div>
                <p className="font-semibold text-foreground">{label}</p>
                <p className="text-foreground/60">{value}</p>
            </div>
        </div>
    );

    if (href) {
        return <Link href={href} target="_blank" className="block">{content}</Link>;
    }
    return content;
};


export const ResumeSection = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <section id="resume" className="bg-transparent py-20 md:py-32 px-4">
            <div ref={ref} className={cn(
                "container mx-auto flex flex-col items-center justify-center transition-all duration-1000 ease-out",
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            )}>
                <h2 className="font-headline text-4xl font-bold md:text-5xl text-center">
                    Professional <span className="text-primary">Profile</span>
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70 text-center">
                    Building immersive web systems from an early stage with a founder's mindset.
                </p>
                <div className="mt-16 w-full flex justify-center">
                    <ResumePanel />
                </div>
            </div>
        </section>
    );
};
