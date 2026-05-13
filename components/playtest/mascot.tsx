"use client"

import { motion } from "framer-motion"

interface MascotProps {
  mood?: "happy" | "excited" | "thinking" | "celebrating"
  size?: "sm" | "md" | "lg" | "xl"
  message?: string
  showPlatform?: boolean
}

export function Mascot({ mood = "happy", size = "md", message, showPlatform = true }: MascotProps) {
  const sizeValues = {
    sm: 100,
    md: 160,
    lg: 220,
    xl: 280
  }

  const currentSize = sizeValues[size]

  const getMoodAnimation = () => {
    switch (mood) {
      case "excited":
        return {
          y: [0, -15, 0],
          transition: { repeat: Infinity, duration: 0.5 }
        }
      case "celebrating":
        return {
          rotate: [-5, 5, -5],
          y: [0, -20, 0],
          transition: { repeat: Infinity, duration: 0.6 }
        }
      case "thinking":
        return {
          rotate: [0, 5, 0],
          transition: { repeat: Infinity, duration: 2 }
        }
      default:
        return {
          y: [0, -10, 0],
          transition: { repeat: Infinity, duration: 2, ease: "easeInOut" }
        }
    }
  }

  return (
    <div className="relative inline-flex flex-col items-center">
      <motion.div 
        animate={getMoodAnimation()}
        style={{ width: currentSize, height: currentSize }}
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Antenna */}
          <motion.g
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            style={{ transformOrigin: "100px 45px" }}
          >
            <line x1="100" y1="45" x2="100" y2="25" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
            <circle cx="100" cy="20" r="6" fill="#f97316" />
            <motion.circle 
              cx="100" cy="20" r="8" 
              fill="#f97316" 
              opacity="0.4"
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ repeat: Infinity, duration: 1 }}
            />
          </motion.g>

          {/* Space Helmet */}
          <ellipse cx="100" cy="75" rx="45" ry="40" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="3" />
          <ellipse cx="100" cy="75" rx="38" ry="33" fill="white" opacity="0.6" />
          
          {/* Helmet Shine */}
          <ellipse cx="85" cy="65" rx="8" ry="12" fill="white" opacity="0.8" />

          {/* Cat Face */}
          <ellipse cx="100" cy="78" rx="30" ry="26" fill="#fb923c" />
          
          {/* Cat Ears */}
          <path d="M75 60 L68 42 L82 55 Z" fill="#fb923c" />
          <path d="M125 60 L132 42 L118 55 Z" fill="#fb923c" />
          <path d="M76 58 L71 46 L80 55 Z" fill="#fed7aa" />
          <path d="M124 58 L129 46 L120 55 Z" fill="#fed7aa" />

          {/* Cat Face Details */}
          {/* Eyes */}
          <ellipse cx="88" cy="75" rx="6" ry="7" fill="#1e293b" />
          <ellipse cx="112" cy="75" rx="6" ry="7" fill="#1e293b" />
          <circle cx="90" cy="73" r="2" fill="white" />
          <circle cx="114" cy="73" r="2" fill="white" />
          
          {/* Nose */}
          <ellipse cx="100" cy="85" rx="4" ry="3" fill="#be185d" />
          
          {/* Mouth */}
          <path d="M96 88 Q100 93 104 88" stroke="#1e293b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M100 88 L100 91" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
          
          {/* Cheeks */}
          <ellipse cx="78" cy="82" rx="5" ry="3" fill="#fca5a5" opacity="0.6" />
          <ellipse cx="122" cy="82" rx="5" ry="3" fill="#fca5a5" opacity="0.6" />

          {/* Astronaut Body */}
          <ellipse cx="100" cy="130" rx="35" ry="30" fill="white" stroke="#0ea5e9" strokeWidth="2" />
          
          {/* Body Details - Blue Stripes */}
          <rect x="85" y="115" width="30" height="8" rx="2" fill="#0ea5e9" />
          
          {/* ID Badge */}
          <rect x="90" y="128" width="20" height="14" rx="2" fill="#0ea5e9" />
          <text x="100" y="138" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">ID</text>

          {/* Arms */}
          <motion.g
            animate={{ rotate: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
            style={{ transformOrigin: "65px 125px" }}
          >
            {/* Left Arm */}
            <ellipse cx="58" cy="125" rx="12" ry="8" fill="white" stroke="#0ea5e9" strokeWidth="2" />
            {/* Left Hand/Paw */}
            <circle cx="48" cy="125" r="8" fill="#fb923c" />
            <circle cx="45" cy="122" r="2" fill="#fed7aa" />
            <circle cx="45" cy="128" r="2" fill="#fed7aa" />
          </motion.g>

          <motion.g
            animate={{ rotate: [10, -10, 10] }}
            transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
            style={{ transformOrigin: "135px 125px" }}
          >
            {/* Right Arm */}
            <ellipse cx="142" cy="125" rx="12" ry="8" fill="white" stroke="#0ea5e9" strokeWidth="2" />
            {/* Right Hand/Paw */}
            <circle cx="152" cy="125" r="8" fill="#fb923c" />
            <circle cx="155" cy="122" r="2" fill="#fed7aa" />
            <circle cx="155" cy="128" r="2" fill="#fed7aa" />
          </motion.g>

          {/* Legs */}
          <ellipse cx="82" cy="158" rx="10" ry="8" fill="white" stroke="#0ea5e9" strokeWidth="2" />
          <ellipse cx="118" cy="158" rx="10" ry="8" fill="white" stroke="#0ea5e9" strokeWidth="2" />
          
          {/* Boots */}
          <ellipse cx="82" cy="165" rx="8" ry="5" fill="#0ea5e9" />
          <ellipse cx="118" cy="165" rx="8" ry="5" fill="#0ea5e9" />

          {/* Tail */}
          <motion.path
            d="M135 145 Q155 140 160 120 Q165 100 155 95"
            stroke="#fb923c"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            animate={{ 
              d: [
                "M135 145 Q155 140 160 120 Q165 100 155 95",
                "M135 145 Q160 145 165 125 Q170 105 160 100",
                "M135 145 Q155 140 160 120 Q165 100 155 95"
              ]
            }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
          <motion.ellipse 
            cx="155" cy="95" rx="8" ry="6" 
            fill="#fed7aa"
            animate={{
              cx: [155, 160, 155],
              cy: [95, 100, 95]
            }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>
      
      {/* Hover Platform */}
      {showPlatform && (
        <motion.div 
          className="relative -mt-2"
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.9, 1, 0.9]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut"
          }}
        >
          <svg width={currentSize * 0.7} height={currentSize * 0.2} viewBox="0 0 120 30">
            {/* Platform glow */}
            <motion.ellipse 
              cx="60" cy="20" rx="50" ry="8" 
              fill="#0ea5e9" 
              opacity="0.3"
              animate={{ ry: [8, 10, 8], opacity: [0.3, 0.5, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
            {/* Main platform */}
            <ellipse cx="60" cy="15" rx="45" ry="12" fill="url(#platformGradient)" />
            {/* Platform shine */}
            <ellipse cx="60" cy="12" rx="35" ry="6" fill="white" opacity="0.3" />
            {/* Sparkles */}
            <motion.circle 
              cx="30" cy="8" r="2" 
              fill="white"
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1, delay: 0 }}
            />
            <motion.circle 
              cx="90" cy="10" r="1.5" 
              fill="#7dd3fc"
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: 0.3 }}
            />
            <motion.circle 
              cx="60" cy="5" r="1.5" 
              fill="white"
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: 0.6 }}
            />
            <defs>
              <linearGradient id="platformGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      )}
      
      {message && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 bg-white border-2 border-sky-200 rounded-2xl px-4 py-2 shadow-lg max-w-[200px] text-center relative"
        >
          <span className="text-sm font-semibold text-slate-700">{message}</span>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l-2 border-t-2 border-sky-200 rotate-45" />
        </motion.div>
      )}
    </div>
  )
}
