'use client';

import * as React from 'react';
import { Home, FileText, CreditCard, Info } from 'lucide-react';
import { AnimeNavBar } from '@/components/ui/anime-navbar';
import ElectricBorder from '../ui/electric-border';

const items = [
  {
    name: 'Home',
    url: '#',
    href: '#',
    icon: Home,
  },
  {
    name: 'Convert',
    url: '#',
    href: '#',
    icon: FileText,
  },
  {
    name: 'Pricing',
    url: '#',
    href: '#',
    icon: CreditCard,
  },
  {
    name: 'About',
    url: '#',
    href: '#',
    icon: Info,
  },
];

export function AnimeNavBarDemo() {
  return (
    <ElectricBorder
      color="#6F42C1"
      chaos={0.153}
      speed={1}
      thickness={1}
      style={{
        borderRadius: '9999px',
      }}
    >
      <AnimeNavBar items={items} defaultActive="Home" />
    </ElectricBorder>
  );
}
