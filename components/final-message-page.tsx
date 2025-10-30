"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Ban } from "lucide-react"

export function FinalMessagePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex items-center justify-center p-4">
      <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
        <Card className="max-w-2xl p-12 md:p-16 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm border-2 border-destructive/50 shadow-2xl">
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <div className="relative">
                <Ban className="w-32 h-32 text-destructive animate-pulse" strokeWidth={2.5} />
                <div className="absolute inset-0 bg-destructive/20 rounded-full blur-2xl animate-pulse" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Você devia parar de gostar de Militares
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground">apenas um conselho</p>
            </div>

            <div className="pt-6 flex items-center justify-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-destructive/50" />
              <span className="text-sm text-muted-foreground">😌</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-destructive/50" />
            </div>
          </div>
        </Card>
      </div>

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-destructive/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-destructive/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>
    </div>
  )
}
