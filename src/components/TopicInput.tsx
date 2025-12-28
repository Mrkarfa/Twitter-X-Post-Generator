"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface TopicInputProps {
  onGenerate: (topic: string) => void;
  isLoading: boolean;
}

export function TopicInput({ onGenerate, isLoading }: TopicInputProps) {
  const [topic, setTopic] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.8,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && !isLoading) {
      onGenerate(topic.trim());
    }
  };

  const characterCount = topic.length;
  const maxCharacters = 200;

  return (
    <div ref={containerRef} className="w-full max-w-2xl mx-auto px-6">
      <form onSubmit={handleSubmit} className="relative">
        {/* Main input card */}
        <div className="glass-card p-2 transition-all duration-300 hover:shadow-2xl">
          <div className="relative">
            <Textarea
              ref={inputRef}
              value={topic}
              onChange={(e) => setTopic(e.target.value.slice(0, maxCharacters))}
              placeholder="Enter a news topic... (e.g., SpaceX Starship launch, AI regulations, crypto market)"
              className="min-h-[100px] resize-none bg-transparent border-0 text-lg placeholder:text-muted-foreground/50 focus-visible:ring-0 focus-visible:ring-offset-0 p-4"
              disabled={isLoading}
            />

            {/* Bottom bar with character count and button */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-border/50">
              <div className="flex items-center gap-4">
                <span
                  className={`text-sm transition-colors ${
                    characterCount > maxCharacters * 0.9
                      ? "text-orange-400"
                      : "text-muted-foreground"
                  }`}
                >
                  {characterCount}/{maxCharacters}
                </span>

                {/* Quick suggestions */}
                <div className="hidden sm:flex items-center gap-2">
                  {["AI", "Crypto", "Tech", "Space"].map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setTopic(suggestion)}
                      className="px-2 py-1 text-xs rounded-md bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                disabled={!topic.trim() || isLoading}
                className="relative overflow-hidden bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <span>Generate Post</span>
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Helper text */}
        <p className="text-center text-sm text-muted-foreground/70 mt-4">
          Press{" "}
          <kbd className="px-2 py-0.5 rounded bg-secondary text-xs font-mono">
            Enter
          </kbd>{" "}
          or click Generate to create your post
        </p>
      </form>
    </div>
  );
}
