"use client"

import { motion } from "framer-motion"

interface BackgroundDecorProps {
  variant?: "home" | "explore" | "wallet" | "profile" | "splash"
}

export function BackgroundDecor({ variant = "home" }: BackgroundDecorProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient - Light blue sky theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-sky-50" />
      
      {/* UFO/Planet - Top Left */}
      <motion.div
        animate={{ y: [-5, 5, -5], rotate: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 left-4"
      >
        <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
          <ellipse cx="20" cy="20" rx="18" ry="8" fill="#4ECDC4" />
          <ellipse cx="20" cy="18" rx="10" ry="10" fill="#45B7AA" />
          <ellipse cx="20" cy="16" rx="6" ry="6" fill="#3DA89B" />
          <circle cx="20" cy="8" r="4" fill="#FF6B6B" />
          <line x1="20" y1="4" x2="20" y2="0" stroke="#FF6B6B" strokeWidth="2" />
        </svg>
      </motion.div>

      {/* Stars */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-24 right-16"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="#FFD93D">
          <polygon points="10,0 12,8 20,8 14,13 16,20 10,16 4,20 6,13 0,8 8,8" />
        </svg>
      </motion.div>
      
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
        className="absolute top-40 left-10"
      >
        <svg width="12" height="12" viewBox="0 0 20 20" fill="#FFD93D">
          <polygon points="10,0 12,8 20,8 14,13 16,20 10,16 4,20 6,13 0,8 8,8" />
        </svg>
      </motion.div>

      {/* Green checkmark icon */}
      <motion.div
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-28 left-8"
      >
        <div className="w-6 h-6 bg-emerald-400 rounded-md flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="white">
            <path d="M2 7l3 3 7-7" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </motion.div>

      {/* Play button icon */}
      <motion.div
        animate={{ y: [3, -3, 3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-6"
      >
        <div className="w-7 h-7 bg-sky-400 rounded-lg flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
            <polygon points="2,0 12,6 2,12" />
          </svg>
        </div>
      </motion.div>

      {/* Geometric shapes - Triangles */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-48 right-8"
      >
        <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[14px] border-b-orange-400" />
      </motion.div>

      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-40 left-6"
      >
        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-rose-400" />
      </motion.div>

      {/* Square shapes */}
      <motion.div
        animate={{ rotate: [0, 90, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-52 right-12"
      >
        <div className="w-4 h-4 bg-sky-400/60 rounded-sm" />
      </motion.div>

      {/* Sparkle dots */}
      <motion.div
        animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute top-36 right-24 w-2 h-2 bg-pink-300 rounded-full"
      />
      
      <motion.div
        animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 0.4 }}
        className="absolute bottom-36 left-16 w-1.5 h-1.5 bg-sky-300 rounded-full"
      />

      {/* Confetti-like small shapes */}
      <motion.div
        animate={{ y: [-2, 2, -2], rotate: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-56 left-4 w-3 h-1 bg-emerald-300 rounded-full"
      />
      
      <motion.div
        animate={{ y: [2, -2, 2], rotate: [0, -10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-28 right-20 w-2 h-1 bg-orange-300 rounded-full"
      />

      {/* Bottom wave decoration */}
      {variant !== "splash" && (
        <div className="absolute bottom-0 left-0 right-0 h-32">
          <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full">
            <path 
              d="M0,40 C100,80 300,0 400,40 L400,100 L0,100 Z" 
              fill="rgba(186, 230, 253, 0.5)"
            />
            <path 
              d="M0,60 C150,20 250,80 400,50 L400,100 L0,100 Z" 
              fill="rgba(125, 211, 252, 0.3)"
            />
          </svg>
        </div>
      )}
    </div>
  )
}
