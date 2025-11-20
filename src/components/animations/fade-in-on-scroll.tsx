'use client';

import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';
import React from 'react';

interface FadeInOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: string;
  duration?: string;
  threshold?: number;
  triggerOnce?: boolean;
}

export function FadeInOnScroll({
  children,
  className,
  delay = '0s',
  duration = '700ms',
  threshold = 0.1,
  triggerOnce = true,
}: FadeInOnScrollProps) {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'fade-in-on-scroll',
        inView && 'is-in-view',
        className
      )}
      style={{
        transitionDuration: duration,
        transitionDelay: delay,
      }}
    >
      {children}
    </div>
  );
}
