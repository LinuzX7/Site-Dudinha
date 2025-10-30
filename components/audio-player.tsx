"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(50)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0])
    if (value[0] === 0) {
      setIsMuted(true)
    } else if (isMuted) {
      setIsMuted(false)
    }
  }

  return (
    <Card className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 p-3 bg-gradient-to-r from-pink-500/95 to-purple-500/95 backdrop-blur-sm border-2 border-white/30 shadow-2xl">
      <audio ref={audioRef} loop>
        <source
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.%20VEIGH%20-%20ENGANA%20DIZENDO%20QUE%20AMA%20FT.%20TZ%20DA%20CORONEL%20%28Dos%20Pr%C3%A9dios%20Deluxe%29%20%5B4Qta7cMSXc4%5D-3b2fpJbvrEg4v0bIhuWWzduF5GSxTb.mp3"
          type="audio/mpeg"
        />
      </audio>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={togglePlay} className="h-8 w-8 text-white hover:bg-white/20">
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>

        <div className="flex items-center gap-2 min-w-[120px]">
          <Button variant="ghost" size="icon" onClick={toggleMute} className="h-8 w-8 text-white hover:bg-white/20">
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
          <Slider value={[volume]} onValueChange={handleVolumeChange} max={100} step={1} className="w-20" />
        </div>

        <span className="text-xs text-white font-medium whitespace-nowrap">Engana Dizendo Que Ama - Veigh</span>
      </div>
    </Card>
  )
}
