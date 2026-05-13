"use client"

import { motion } from "framer-motion"
import { Mascot } from "./mascot"
import { BackgroundDecor } from "./background-decor"
import { PlayTestLogo } from "./logo"

export function SplashScreen() {
  return (
    <div className="h-full relative overflow-hidden">
      {/* Background */}
      <BackgroundDecor variant="splash" />
      
      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center">
        {/* Logo */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", damping: 12 }}
          className="mb-8"
        >
          <PlayTestLogo size="xl" showText={true} />
        </motion.div>

        {/* Mascot with grand entrance */}
        <motion.div
          initial={{ scale: 0, rotate: -180, y: 100 }}
          animate={{ scale: 1, rotate: 0, y: 0 }}
          transition={{ 
            type: "spring", 
            damping: 10, 
            stiffness: 100,
            delay: 0.5 
          }}
        >
          <Mascot mood="celebrating" size="lg" showPlatform />
        </motion.div>

        {/* Loading Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex flex-col items-center"
        >
          <div className="flex items-center gap-1.5">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
              className="w-2 h-2 bg-blue-400 rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
              className="w-2 h-2 bg-blue-500 rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
              className="w-2 h-2 bg-blue-600 rounded-full"
            />
          </div>
          <p className="text-sm text-slate-500 mt-3 font-medium">Memuat...</p>
        </motion.div>

        {/* Version */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 text-xs text-slate-400"
        >
          Version 1.0.0
        </motion.p>
      </div>
    </div>
  )
}
