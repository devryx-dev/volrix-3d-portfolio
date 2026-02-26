'use client';

import React, { useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface SquaresProps {
  children: React.ReactNode;
  className?: string;
  squareSize?: number;
  speed?: number;
  borderColor?: string;
  hoverFillColor?: string;
}

// A simple class to manage the state of each logical square in the grid.
class Square {
  x: number;
  y: number;
  size: number;
  isHovered: boolean;

  constructor(x: number, y: number, size: number) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.isHovered = false;
  }

  // Draws the square on the canvas context at a given offset.
  draw(
    ctx: CanvasRenderingContext2D,
    offsetX: number,
    offsetY: number,
    borderColor: string,
    hoverFillColor: string
  ) {
    ctx.beginPath();
    const drawX = this.x + offsetX;
    const drawY = this.y + offsetY;

    ctx.rect(drawX, drawY, this.size, this.size);

    if (this.isHovered) {
      ctx.fillStyle = hoverFillColor;
      ctx.fill();
    }

    ctx.strokeStyle = borderColor;
    ctx.stroke();
  }
}

export const Squares: React.FC<SquaresProps> = ({
  children,
  className,
  squareSize = 50,
  speed = 0.5,
  borderColor = 'hsla(var(--primary), 0.1)',
  hoverFillColor = 'hsla(var(--primary), 0.2)',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();
  const squaresRef = useRef<Square[][]>([]);
  const mousePosRef = useRef<{ x: number; y: number } | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });

  // Initializes the grid of Square objects based on canvas dimensions.
  const createGrid = useCallback((width: number, height: number) => {
    const newSquares: Square[][] = [];
    const cols = Math.ceil(width / squareSize) + 2; // +2 for seamless looping
    const rows = Math.ceil(height / squareSize) + 2;

    for (let i = 0; i < rows; i++) {
      newSquares[i] = [];
      for (let j = 0; j < cols; j++) {
        newSquares[i][j] = new Square(
          j * squareSize - squareSize,
          i * squareSize - squareSize,
          squareSize
        );
      }
    }
    squaresRef.current = newSquares;
  }, [squareSize]);


  // The core drawing function, called on every animation frame.
  const draw = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    // Update and loop the animation offset.
    offsetRef.current.x += speed;
    offsetRef.current.y += speed;
    if (offsetRef.current.x > squareSize) offsetRef.current.x -= squareSize;
    if (offsetRef.current.y > squareSize) offsetRef.current.y -= squareSize;
    
    const globalOffsetX = offsetRef.current.x;
    const globalOffsetY = offsetRef.current.y;

    // Iterate through squares, check for hover, and draw them.
    squaresRef.current.forEach(row => {
      row.forEach(square => {
        square.isHovered = false;
        if (mousePosRef.current) {
          const mouse = mousePosRef.current;
          const sx = square.x + globalOffsetX;
          const sy = square.y + globalOffsetY;
          if (
            mouse.x > sx &&
            mouse.x < sx + square.size &&
            mouse.y > sy &&
            mouse.y < sy + square.size
          ) {
            square.isHovered = true;
          }
        }
        square.draw(ctx, globalOffsetX, globalOffsetY, borderColor, hoverFillColor);
      });
    });

  }, [speed, squareSize, borderColor, hoverFillColor]);

  // The animation loop runner.
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    draw(ctx, canvas.width, canvas.height);
    animationFrameId.current = requestAnimationFrame(animate);
  }, [draw]);


  // Effect to set up canvas, listeners, and cleanup.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Handles resizing of the canvas, respecting device pixel ratio.
    const handleResize = () => {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.scale(dpr, dpr);
        }
        createGrid(rect.width, rect.height);
    };

    // Tracks mouse position relative to the canvas.
    const handleMouseMove = (e: MouseEvent) => {
        if(canvasRef.current){
            const rect = canvasRef.current.getBoundingClientRect();
            mousePosRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            };
        }
    };
    
    // Resets mouse position when it leaves the window.
    const handleMouseLeave = () => {
        mousePosRef.current = null;
    }

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    animationFrameId.current = requestAnimationFrame(animate);

    // Cleanup function to remove listeners.
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [createGrid, animate]);

  return (
    <div className={cn('relative w-full isolate', className)}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 w-full h-full opacity-50 mix-blend-lighten"
      />
      <div className="absolute inset-0 z-10 w-full h-full bg-[radial-gradient(ellipse_at_center,transparent_20%,hsl(var(--background)))] pointer-events-none" />
      <div className="relative z-20">{children}</div>
    </div>
  );
};
