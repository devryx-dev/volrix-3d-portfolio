'use client';
import React from 'react';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const ContactSection = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <section id="contact" className="bg-transparent py-20 md:py-32 px-4">
            <div
                ref={ref}
                className={cn(
                    "container mx-auto flex flex-col items-center justify-center text-center transition-all duration-1000 ease-out",
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                )}
            >
                <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8" style={{ textShadow: '0 2px 20px hsla(var(--primary), 0.5)' }}>
                    Let's Connect
                </h2>
                
                <Button
                    asChild
                    size="lg"
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-0.5 font-bold transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
                >
                    <Link href="https://instagram.com/volrix_0" target="_blank" rel="noopener noreferrer">
                        <span className="absolute inset-[-1000%] animate-spin bg-[conic-gradient(from_90deg_at_50%_50%,hsl(var(--primary))_0%,hsl(var(--secondary))_50%,hsl(var(--primary))_100%)]" style={{ animationDuration: '4s' }} />
                        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-card px-8 py-4 text-base text-foreground backdrop-blur-3xl transition-all duration-200 group-hover:bg-card/80 gap-2">
                            Contact Me <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </span>
                    </Link>
                </Button>
            </div>
        </section>
    );
};
