"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Clock } from "lucide-react"

export function LifeCounter() {
  const [timeAlive, setTimeAlive] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    // Maria Eduarda nasceu em 30/10/2006 (19 anos em 30/10/2025)
    const birthDate = new Date("2006-10-30T00:00:00")

    const updateCounter = () => {
      const now = new Date()
      const diff = now.getTime() - birthDate.getTime()

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeAlive({ days, hours, minutes, seconds })
    }

    updateCounter()
    const interval = setInterval(updateCounter, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-8 bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm border-2 border-secondary/30">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="w-8 h-8 text-secondary animate-pulse" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Tempo de Vida</h2>
            <Clock className="w-8 h-8 text-secondary animate-pulse" />
          </div>

          <p className="text-muted-foreground text-lg">Esse contador foi feito com muito carinho, para que voce se de conta de uma única coisa: VOCÊ ESTA UMA VELHINHA!!!</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-background/50 p-6 rounded-lg border border-primary/20">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{timeAlive.days.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Dias</div>
            </div>

            <div className="bg-background/50 p-6 rounded-lg border border-secondary/20">
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">{timeAlive.hours}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Horas</div>
            </div>

            <div className="bg-background/50 p-6 rounded-lg border border-accent/20">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{timeAlive.minutes}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Minutos</div>
            </div>

            <div className="bg-background/50 p-6 rounded-lg border border-primary/20">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{timeAlive.seconds}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Segundos</div>
            </div>
          </div>

          <p className="text-foreground text-lg pt-4">19 anos de luz, alegria e perfeição! ✨</p>
        </div>
      </Card>
    </div>
  )
}
