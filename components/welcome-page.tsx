"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Heart, Star } from "lucide-react"

interface WelcomePageProps {
  onStart: () => void
}

export function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-primary/30 via-background to-secondary/30">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute top-1/4 right-20 w-56 h-56 bg-secondary/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-20 left-1/3 w-48 h-48 bg-accent/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-36 h-36 bg-primary/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-32 h-32 bg-secondary/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      {/* Floating stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Star
            key={i}
            className="absolute text-accent/40 animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 16 + 8}px`,
              height: `${Math.random() * 16 + 8}px`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Decorative hearts */}
        <div className="mb-12 animate-slide-in">
          <div className="flex items-center justify-center gap-4">
            <Heart className="w-8 h-8 text-primary fill-primary animate-pulse" />
            <Heart
              className="w-12 h-12 text-secondary fill-secondary animate-pulse"
              style={{ animationDelay: "0.3s" }}
            />
            <Heart className="w-8 h-8 text-accent fill-accent animate-pulse" style={{ animationDelay: "0.6s" }} />
          </div>
        </div>

        {/* Main title */}
        <div className="text-center mb-16 space-y-6 animate-slide-in" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
              Bem Vindo ao
            </h1>
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
          </div>

          <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent animate-pulse-glow">
            Mundo da Dudinha
          </h2>

          <div className="flex items-center justify-center gap-2 mt-8">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            <p className="text-xl md:text-2xl text-foreground/80">Uma celebração especial</p>
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          </div>
        </div>

        {/* Start button */}
        <div className="animate-slide-in" style={{ animationDelay: "0.4s" }}>
          <Button
            onClick={onStart}
            size="lg"
            className="text-2xl md:text-3xl px-16 py-10 rounded-full bg-gradient-to-r from-primary via-secondary to-accent hover:from-primary/90 hover:via-secondary/90 hover:to-accent/90 animate-pulse-glow transition-all duration-300 hover:scale-110 shadow-2xl"
          >
            <Sparkles className="w-8 h-8 mr-3" />
            START
            <Sparkles className="w-8 h-8 ml-3" />
          </Button>
        </div>

        {/* Decorative sparkles */}
        <div className="mt-12 animate-slide-in" style={{ animationDelay: "0.6s" }}>
          <div className="flex items-center justify-center gap-4">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            <Sparkles className="w-8 h-8 text-secondary animate-pulse" style={{ animationDelay: "0.3s" }} />
            <Sparkles className="w-6 h-6 text-accent animate-pulse" style={{ animationDelay: "0.6s" }} />
          </div>
        </div>
      </div>
    </div>
  )
}
