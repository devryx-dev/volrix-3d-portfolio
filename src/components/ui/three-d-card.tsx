'use client';
import React from 'react';
import { Button } from './button';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const ThreeDCard = ({ project, isExpanded, onToggle }: { project: any, isExpanded: boolean, onToggle: () => void }) => {
  return (
    <div className="project-card-parent">
      <div className="project-card">
        <div className="project-card-content-box">
          <span className="project-card-title">{project.title}</span>
          <p className="project-card-content">
            {isExpanded ? project.problem : project.summary}
          </p>

          {isExpanded && (
             <div className="mt-4 space-y-4 text-sm" style={{ transform: 'translate3d(0, 0, 20px)' }}>
                <div>
                    <h4 className="font-bold text-primary-foreground">Approach</h4>
                    <ul className="list-disc list-inside mt-1 space-y-1 text-primary-foreground/80">
                    {project.approach.map((item: string, i: number) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-primary-foreground">Result</h4>
                    <p className="text-primary-foreground/80">{project.result}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech: string, i: number) => (
                        <span key={i} className="text-xs bg-background/20 text-primary-foreground px-2 py-1 rounded-full">{tech}</span>
                    ))}
                </div>
                <div className="flex gap-2 pt-2">
                   <Button asChild variant="ghost" size="sm" className="bg-background/20 hover:bg-background/40 text-primary-foreground">
                      <Link href={project.links.github} target="_blank">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="sm" className="bg-background/20 hover:bg-background/40 text-primary-foreground">
                      <Link href={project.links.live} target="_blank">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live
                      </Link>
                    </Button>
                </div>
             </div>
          )}


          <span className="project-card-see-more" onClick={onToggle}>
            {isExpanded ? 'See Less' : 'See More'}
          </span>
        </div>
        <div className="project-card-date-box">
          <span className="month">{project.date}</span>
          <span className="date">{project.day}</span>
        </div>
      </div>
    </div>
  );
};
