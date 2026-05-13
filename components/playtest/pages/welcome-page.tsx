"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mascot } from "../mascot"
import { BackgroundDecor } from "../background-decor"
import { PlayTestLogo } from "../logo"

interface WelcomePageProps {
  onGetStarted: () => void
  onLogin: () => void
}

export function WelcomePage({ onGetStarted, onLogin }: WelcomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Selamat Datang di PlayTest ID!",
      description: "Platform testing aplikasi terbaik di Indonesia. Main game, test aplikasi, dan dapatkan reward!",
      mascotMood: "excited" as const
    },
    {
      title: "Test Aplikasi, Dapatkan Hadiah",
      description: "Setiap menit bermain akan memberimu XP dan koin yang bisa ditukar dengan hadiah menarik.",
      mascotMood: "happy" as const
    },
    {
      title: "Naik Level, Unlock Bonus",
      description: "Semakin tinggi levelmu, semakin besar reward yang bisa kamu dapatkan!",
      mascotMood: "celebrating" as const
    }
  ]

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      onGetStarted()
    }
  }

  return (
    <div className="h-full relative overflow-hidden">
      <BackgroundDecor variant="splash" />
      
      <div className="relative h-full flex flex-col">
        {/* Logo */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="flex items-center justify-center pt-8 pb-4"
        >
          <PlayTestLogo size="md" showText={true} />
        </motion.div>

        {/* Mascot with entrance animation */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 15 }}
              className="flex flex-col items-center"
            >
              <motion.div
                initial={{ rotate: -10 }}
                animate={{ rotate: 0 }}
                transition={{ type: "spring", damping: 8 }}
              >
                <Mascot 
                  mood={slides[currentSlide].mascotMood} 
                  size="xl" 
                  showPlatform 
                />
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center mt-6"
              >
                <h2 className="text-xl font-bold text-slate-700 mb-2">
                  {slides[currentSlide].title}
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed px-4">
                  {slides[currentSlide].description}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center justify-center gap-2 py-4">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? "w-6 bg-sky-500" 
                  : "w-2 bg-slate-300"
              }`}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Bottom Actions */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="px-6 pb-8 space-y-3"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="w-full py-4 bg-gradient-to-r from-emerald-400 to-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-emerald-200 flex items-center justify-center gap-2"
          >
            {currentSlide < slides.length - 1 ? (
              <>
                Selanjutnya
                <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                  <path d="M7 4l6 6-6 6" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                  <polygon points="3,0 16,8 3,16" />
                </svg>
                Mulai Sekarang!
              </>
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogin}
            className="w-full py-4 bg-white text-sky-600 font-bold rounded-2xl border-2 border-sky-200 shadow-sm"
          >
            Sudah Punya Akun? Masuk
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
