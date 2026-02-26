'use client';
import React from 'react';
import Link from 'next/link';

export const ThreeDCard = ({ project }: { project: any }) => {
  return (
    <div className="project-card-parent">
      <div className="project-card">
        <div className="project-card-content-box">
          <span className="project-card-title">{project.title}</span>
          <p className="project-card-content">
            {project.summary}
          </p>
          <div className="mt-4 flex gap-4">
            <Link href={project.links.live} target="_blank" className="project-card-see-more !mt-0">
              Live Demo
            </Link>
            {project.links.github && (
              <Link href={project.links.github} target="_blank" className="project-card-see-more !mt-0">
                GitHub
              </Link>
            )}
          </div>
        </div>
        <div className="project-card-date-box">
          <span className="date" style={{ fontSize: '28px', lineHeight: '40px' }}>
            &lt;/&gt;
          </span>
        </div>
      </div>
    </div>
  );
};
