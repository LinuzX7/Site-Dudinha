"use client"

import { useState } from "react"
import { WelcomePage } from "@/components/welcome-page"
import { LandingPage } from "@/components/landing-page"
import { GalleryPage } from "@/components/gallery-page"
import { FinalMessagePage } from "@/components/final-message-page"
import { AudioPlayer } from "@/components/audio-player"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"welcome" | "landing" | "gallery" | "final">("welcome")

  return (
    <main className="min-h-screen">
      {currentPage === "welcome" && <WelcomePage onStart={() => setCurrentPage("landing")} />}
      {currentPage === "landing" && <LandingPage onStart={() => setCurrentPage("gallery")} />}
      {currentPage === "gallery" && <GalleryPage onNextStep={() => setCurrentPage("final")} />}
      {currentPage === "final" && <FinalMessagePage />}

      <AudioPlayer />
    </main>
  )
}
