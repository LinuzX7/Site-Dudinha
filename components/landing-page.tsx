"use client"

import { Button } from "@/components/ui/button"
import { Music, Sparkles, Heart } from "lucide-react"

interface LandingPageProps {
  onStart: () => void
}

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-background via-card to-background">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute top-40 right-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-20 left-1/4 w-36 h-36 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-40 right-1/3 w-28 h-28 bg-primary/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Veigh references */}
        <div className="mb-8 text-center space-y-4 animate-slide-in">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Music className="w-8 h-8 text-primary animate-pulse" />
            <h2 className="text-2xl md:text-3xl font-bold text-primary">VEIGH</h2>
            <Music className="w-8 h-8 text-primary animate-pulse" />
          </div>

          <div className="space-y-2 text-muted-foreground">
            <p className="text-lg md:text-xl italic">"Dos Prédios"</p>
            <p className="text-lg md:text-xl italic">"Novo Balanço"</p>
            <p className="text-lg md:text-xl italic">"Hora Errada"</p>
          </div>
        </div>

        {/* Main title */}
        <div className="text-center mb-12 space-y-4 animate-slide-in" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-accent animate-pulse" />
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Maria Eduarda
            </h1>
            <Sparkles className="w-6 h-6 text-accent animate-pulse" />
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground">Cunha Couto</p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <Heart className="w-5 h-5 text-primary fill-primary animate-pulse" />
            <p className="text-lg md:text-xl text-foreground">19 Anos de Luz</p>
            <Heart className="w-5 h-5 text-primary fill-primary animate-pulse" />
          </div>
        </div>

        {/* Decorative elements */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-2xl animate-slide-in"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-primary/20 text-center">
            <Music className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Trap</p>
          </div>
          <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-secondary/20 text-center">
            <Sparkles className="w-8 h-8 mx-auto mb-2 text-secondary" />
            <p className="text-sm text-muted-foreground">Única</p>
          </div>
          <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-accent/20 text-center">
            <Heart className="w-8 h-8 mx-auto mb-2 text-accent fill-accent" />
            <p className="text-sm text-muted-foreground">Especial</p>
          </div>
          <div className="bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-primary/20 text-center">
            <Sparkles className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Perfeita</p>
          </div>
        </div>

        {/* Start button */}
        <div className="animate-slide-in" style={{ animationDelay: "0.6s" }}>
          <Button
            onClick={onStart}
            size="lg"
            className="text-xl px-12 py-8 rounded-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 animate-pulse-glow transition-all duration-300 hover:scale-105"
          >
            <Sparkles className="w-6 h-6 mr-2" />
            START
            <Sparkles className="w-6 h-6 ml-2" />
          </Button>
        </div>

        {/* Footer text */}
        <div className="mt-12 text-center animate-slide-in" style={{ animationDelay: "0.8s" }}>
          <p className="text-sm md:text-base text-muted-foreground italic">
            Uma homenagem especial para alguém extraordinário
          </p>
        </div>
      </div>
    </div>
  )
}
