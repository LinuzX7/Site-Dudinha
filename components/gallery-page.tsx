"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Heart, Sparkles, Calendar, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { LifeCounter } from "@/components/life-counter"
import { Button } from "@/components/ui/button"

export function GalleryPage({ onNextStep }: { onNextStep?: () => void }) {
  const [isVisible, setIsVisible] = useState(false)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [showNextButton, setShowNextButton] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight
      const documentHeight = document.documentElement.scrollHeight

      if (scrollPosition >= documentHeight - 100) {
        setShowNextButton(true)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photos.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const photos = [
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250707-WA0019-VOrz3CfWlNhoEy070FLKegU5RfZr7C.jpg",
      message: "Sua beleza é incomparável, cada detalhe seu é perfeito",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250707-WA0022-5kKKuVi30mD9J3cGxnJWKcONeiwIjT.jpg",
      message: "Seu sorriso ilumina qualquer lugar, você é pura luz",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250707-WA0020-2BkctWfKDIRUmm56Vs6fRsMQRY4qFh.jpg",
      message: "Você é única, não existe ninguém como você no mundo",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250707-WA0023-FlJv00LAlQdCKv26GPqxgbckeHFTQA.jpg",
      message: "Sua alegria é contagiante, você torna tudo melhor",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250707-WA0021-MCrOsxGRSlLkOrMm8RgsE3FNl8bASx.jpg",
      message: "Você é incrível em tudo que faz, uma verdadeira campeã",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250707-WA0024-u80KaV0KeKRokNlUMaa93cODoekjMK.jpg",
      message: "Seu olhar transmite tanta paz e felicidade",
    },
  ]

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % photos.length)
  }

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 py-16 px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-8 h-8 text-primary fill-primary animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Maria Eduarda
            </h1>
            <Heart className="w-8 h-8 text-primary fill-primary animate-pulse" />
          </div>

          <p className="text-xl md:text-2xl text-foreground leading-relaxed">
            Você é a pessoa mais linda, única e perfeita que eu conheço
          </p>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Calendar className="w-5 h-5" />
            <p className="text-lg">30 de Outubro de 2025 • 19 Anos</p>
          </div>
        </div>
      </div>

      {/* Life Counter */}
      <div className="py-12 px-4">
        <LifeCounter />
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="relative">
          {/* Main carousel card */}
          <Card className="overflow-hidden border-2 border-primary/30 hover:border-primary/50 transition-all duration-500">
            <div className="relative aspect-[4/3] md:aspect-[16/9] overflow-hidden bg-black">
              <img
                src={photos[currentPhotoIndex].url || "/placeholder.svg"}
                alt={`Maria Eduarda ${currentPhotoIndex + 1}`}
                className="w-full h-full object-contain transition-all duration-700"
                key={currentPhotoIndex}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <Button
                onClick={prevPhoto}
                size="icon"
                variant="ghost"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full w-12 h-12"
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>
              <Button
                onClick={nextPhoto}
                size="icon"
                variant="ghost"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full w-12 h-12"
              >
                <ChevronRight className="w-8 h-8" />
              </Button>

              <div className="absolute top-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                {currentPhotoIndex + 1} / {photos.length}
              </div>
            </div>

            <div className="p-8 bg-card/80 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <Sparkles className="w-6 h-6 text-accent flex-shrink-0 mt-1 animate-pulse" />
                <p className="text-lg md:text-xl text-foreground leading-relaxed">
                  {photos[currentPhotoIndex].message}
                </p>
              </div>
            </div>
          </Card>

          {/* Thumbnail indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPhotoIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentPhotoIndex ? "bg-primary w-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <Card className="p-8 md:p-12 bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm border-2 border-primary/30">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Heart className="w-10 h-10 text-primary fill-primary animate-pulse" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Você Importa Muito Pra Mim</h2>
              <Heart className="w-10 h-10 text-primary fill-primary animate-pulse" />
            </div>

            <p className="text-xl md:text-2xl text-foreground leading-relaxed">
              Duda, você é uma pessoa extraordinária. Sua presença na minha vida (Mesmo que não seja presencial) é um
              presente que eu agradeço todos os dias. Você é linda por dentro e por fora, única em sua essência, e
              absolutamente perfeita do jeito que é.
            </p>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Que esses 19 anos sejam apenas o começo de uma vida cheia de realizações, alegrias e momentos
              inesquecíveis. Você merece tudo de melhor que esse mundo pode oferecer!
            </p>

            <div className="flex items-center justify-center gap-2 pt-6">
              <Sparkles className="w-6 h-6 text-accent" />
              <p className="text-2xl font-bold text-primary">Feliz Aniversário pra minha eterna gêmea!</p>
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
          </div>
        </Card>
      </div>

      {showNextButton && onNextStep && (
        <div className="flex justify-center pb-16 px-4">
          <Button
            onClick={onNextStep}
            size="lg"
            className="bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold text-xl px-12 py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 animate-bounce"
          >
            Próxima Etapa
            <ArrowRight className="w-6 h-6 ml-2" />
          </Button>
        </div>
      )}
    </div>
  )
}
