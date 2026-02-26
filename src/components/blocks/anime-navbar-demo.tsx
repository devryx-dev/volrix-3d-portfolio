'use client';

import * as React from 'react';
import { Home, Info, Rocket, Code, FileText, Mail } from 'lucide-react';
import { AnimeNavBar } from '@/components/ui/anime-navbar';


const items = [
  {
    name: 'Home',
    url: '#home',
    href: '#home',
    icon: Home,
  },
  {
    name: 'About',
    url: '#about',
    href: '#about',
    icon: Info,
  },
  {
    name: 'Projects',
    url: '#projects',
    href: '#projects',
    icon: Rocket,
  },
  {
    name: 'Skills',
    url: '#skills',
    href: '#skills',
    icon: Code,
  },
  {
    name: 'Resume',
    url: '#resume',
    href: '#resume',
    icon: FileText,
  },
  {
    name: 'Contact',
    url: '#contact',
    href: '#contact',
    icon: Mail,
  },
];

export function AnimeNavBarDemo() {
  return (
      <AnimeNavBar items={items} defaultActive="Home" />
  );
}
