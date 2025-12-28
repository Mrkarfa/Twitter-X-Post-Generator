"use client";

import { useState } from "react";
import { Hero } from "@/components/Hero";
import { TopicInput } from "@/components/TopicInput";
import { PostPreview } from "@/components/PostPreview";
import { BentoGrid } from "@/components/BentoGrid";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Footer } from "@/components/Footer";

interface GeneratedData {
  postText: string;
  imageUrl?: string;
  newsContext?: string;
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedData, setGeneratedData] = useState<GeneratedData | null>(
    null
  );

  const handleGenerate = async (topic: string) => {
    setIsLoading(true);
    setError(null);
    setGeneratedData(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate post");
      }

      if (data.success && data.data) {
        setGeneratedData(data.data);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <Hero />

      {/* Input Section */}
      <section className="py-12">
        <TopicInput onGenerate={handleGenerate} isLoading={isLoading} />
      </section>

      {/* Results Section */}
      <section className="py-12 px-6">
        <div className="max-w-2xl mx-auto">
          {/* Loading State */}
          {isLoading && <LoadingSpinner />}

          {/* Error State */}
          {error && !isLoading && (
            <div className="glass-card p-6 border-red-500/30">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-red-500/10">
                  <svg
                    className="w-5 h-5 text-red-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-red-400 mb-1">
                    Generation Failed
                  </h3>
                  <p className="text-sm text-muted-foreground">{error}</p>
                  {error.includes("API key") && (
                    <p className="text-sm text-muted-foreground/70 mt-2">
                      Make sure to set{" "}
                      <code className="px-1 py-0.5 rounded bg-secondary text-xs">
                        OPENAI_API_KEY
                      </code>{" "}
                      in your{" "}
                      <code className="px-1 py-0.5 rounded bg-secondary text-xs">
                        .env.local
                      </code>{" "}
                      file.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Success State */}
          {generatedData && !isLoading && (
            <PostPreview
              postText={generatedData.postText}
              imageUrl={generatedData.imageUrl}
              newsContext={generatedData.newsContext}
            />
          )}
        </div>
      </section>

      {/* Features Section */}
      <BentoGrid />

      {/* Footer */}
      <Footer />
    </main>
  );
}
