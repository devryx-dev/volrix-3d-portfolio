'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function AnimeNavBar({
  items,
  defaultActive,
  className,
}: {
  items: {
    name: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
  defaultActive: string;
  className?: string;
}) {
  const [activeItem, setActiveItem] = useState(defaultActive);

  useEffect(() => {
    const handleScroll = () => {
      const sections = items.map(item => document.querySelector(item.href)).filter(Boolean);
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      let currentSection = '';
      for (const section of sections) {
        if (section && (section as HTMLElement).offsetTop <= scrollPosition) {
          const correspondingItem = items.find(item => item.href === `#${section.id}`);
          if(correspondingItem) {
            currentSection = correspondingItem.name;
          }
        }
      }
      
      if(currentSection) {
        setActiveItem(currentSection);
      } else {
         // If no section is in view (e.g., at the very top or bottom), default to the first item
         const firstItem = items[0];
         if(window.scrollY < window.innerHeight / 3) {
            setActiveItem(firstItem.name);
         }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        
        const correspondingItem = items.find(item => item.href === href);
        if (correspondingItem) {
            setActiveItem(correspondingItem.name);
        }
    }
  };

  return (
    <nav
      className={cn(
        'relative flex w-max mx-auto border border-primary/20 rounded-full bg-background/70 backdrop-blur-sm z-20 overflow-hidden p-2',
        className
      )}
    >
      {items.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            'relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ease-in-out',
            activeItem === item.name
              ? 'text-primary-foreground'
              : 'text-foreground/60 hover:text-foreground'
          )}
          onClick={(e) => handleLinkClick(e, item.href)}
        >
          <div className="relative z-10 flex items-center gap-2">
            <item.icon className="w-4 h-4" />
            <span>{item.name}</span>
          </div>
          {activeItem === item.name && (
            <span
              style={{
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                position: 'absolute',
                borderRadius: '9999px',
                backgroundColor: 'hsl(var(--primary))',
                zIndex: 0,
              }}
              className="animate-in fade-in-0"
            />
          )}
        </Link>
      ))}
    </nav>
  );
}
