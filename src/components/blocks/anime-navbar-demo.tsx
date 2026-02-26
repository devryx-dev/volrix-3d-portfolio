'use client';

import * as React from 'react';
import { Home, Info, Rocket, Code, FileText, Mail } from 'lucide-react';
import { AnimeNavBar } from '@/components/ui/anime-navbar';


const items = [
  {
    name: 'Home',
    href: '#home',
    icon: Home,
  },
  {
    name: 'About',
    href: '#about',
    icon: Info,
  },
  {
    name: 'Projects',
    href: '#projects',
    icon: Rocket,
  },
  {
    name: 'Skills',
    href: '#skills',
    icon: Code,
  },
  {
    name: 'Resume',
    href: '#resume',
    icon: FileText,
  },
  {
    name: 'Contact',
    href: '#contact',
    icon: Mail,
  },
];

export function AnimeNavBarDemo() {
  return (
      <AnimeNavBar items={items} defaultActive="Home" />
  );
}
