"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({
  message = "Generating your post...",
}: LoadingSpinnerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the container in
      gsap.from(containerRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.5,
        ease: "power3.out",
      });

      // Animate the dots
      if (dotsRef.current) {
        const dots = dotsRef.current.children;
        gsap.to(dots, {
          y: -10,
          stagger: 0.15,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
          duration: 0.4,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full max-w-md mx-auto">
      <div className="glass-card p-8 text-center">
        {/* Animated dots */}
        <div ref={dotsRef} className="flex justify-center gap-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-blue-400" />
          <div className="w-3 h-3 rounded-full bg-purple-400" />
          <div className="w-3 h-3 rounded-full bg-pink-400" />
        </div>

        {/* Loading message */}
        <p className="text-lg font-medium text-foreground mb-2">{message}</p>

        {/* Status updates */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Searching for latest news...
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground animate-pulse-soft">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            Crafting your tweet...
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground/50">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            Generating image...
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-6 h-1 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-shimmer"
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}
