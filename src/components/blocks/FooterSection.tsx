'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Instagram } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

export const FooterSection = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <footer ref={ref} className={cn("w-full py-6 px-4 bg-background/30 backdrop-blur-sm transition-opacity duration-1000", inView ? 'opacity-100' : 'opacity-0')}>
            <div className="container mx-auto">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-6" />
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-center md:text-left">
                        <Link href="#home">
                            <span className="font-headline text-xl text-primary hover:text-primary/80 transition-colors">
                                𝕍𝕆𝕃ℝ𝕀𝕏
                            </span>
                        </Link>
                    </div>

                    <div className="text-xs text-foreground/50 text-center">
                        © {new Date().getFullYear()} 𝕍𝕆𝕃ℝ𝕀𝕏. All rights reserved.
                    </div>

                    <div className="flex items-center gap-5">
                        <Link href="https://github.com/deathfire1245" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github className="w-5 h-5 text-foreground/60 hover:text-primary hover:scale-110 transition-all" />
                        </Link>
                        <Link href="https://instagram.com/volrix_0" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram className="w-5 h-5 text-foreground/60 hover:text-primary hover:scale-110 transition-all" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
