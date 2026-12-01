"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import SpecialDay from "@/components/SpecialDay"
import BirthdayCelebration from "@/components/birthday-celebration"
import BirthdayBackdrop from "@/components/BirthdayBackdrop"
import Confetti from "@/components/confetti"
import FloatingHearts from "@/components/floating-hearts"
import Loader from "@/components/Loader"

export default function Home() {
  const [isBirthday, setIsBirthday] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const audioRef = useRef(null)

  const [started, setStarted] = useState(false)
  const [musicFailed, setMusicFailed] = useState(false)

  const startPresentation = () => {
    const audio = audioRef.current
    audio.volume = 0.8
    audio.play().catch(() => setMusicFailed(true))
    setStarted(true)
  }

  return (
    <>
      <audio ref={audioRef} src="./headlines.mp3" preload="auto" loop controls={musicFailed}
        className={musicFailed ? "fixed bottom-4 left-4 z-50" : undefined} />
      {!started ? (
        <main className="birthday-start-screen">
          <button type="button" onClick={startPresentation}
            className="cursor-pointer rounded-full bg-rose-700 px-8 py-4 font-semibold text-white">
            Start with music
          </button>
        </main>
      ) : isLoading ? <Loader onComplete={() => setIsLoading(false)} /> : isBirthday ? (
        <main className="min-h-screen bg-gradient-to-b from-rose-100 to-purple-100 flex flex-col items-center justify-center px-6 py-16 sm:p-8 overflow-hidden">
          <BirthdayBackdrop />
          <Confetti />
          <FloatingHearts />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full max-w-3xl mx-auto"
          >
            <motion.div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-rose-100 p-8 border-2 border-rose-200"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}>
              <BirthdayCelebration />
            </motion.div>
          </motion.div>

        </main>
      ) : <SpecialDay onContinue={() => setIsBirthday(true)} />}
    </>
  )
}
