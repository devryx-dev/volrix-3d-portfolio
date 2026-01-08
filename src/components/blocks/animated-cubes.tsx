'use client';

import React from 'react';

const CubeColumn = ({ x, y }: { x: number; y: number }) => (
  <div style={{ '--x': x, '--y': y } as React.CSSProperties}>
    <span style={{ '--i': 3 } as React.CSSProperties}></span>
    <span style={{ '--i': 2 } as React.CSSProperties}></span>
    <span style={{ '--i': 1 } as React.CSSProperties}></span>
  </div>
);

const Cube = ({ zIndex, translateX, translateY }: { zIndex: number; translateX: number; translateY: number }) => (
  <div
    className="cube"
    style={{
      position: 'relative',
      zIndex,
      translate: `${translateX}px ${translateY}px`,
    }}
  >
    <CubeColumn x={-1} y={0} />
    <CubeColumn x={0} y={0} />
    <CubeColumn x={1} y={0} />
  </div>
);

export const AnimatedCubes = () => {
  return (
    <div
      className="cubes-container relative"
      style={{ top: '-80px' }}
    >
      <Cube zIndex={2} translateX={0} translateY={0} />
      <Cube zIndex={1} translateX={-60} translateY={-60} />
      <Cube zIndex={3} translateX={60} translateY={60} />
    </div>
  );
};
