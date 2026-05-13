"use client"

import { motion } from "framer-motion"

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl"
  showText?: boolean
  animate?: boolean
  iconOnly?: boolean
}

export function PlayTestLogo({ size = "md", showText = true, animate = false, iconOnly = false }: LogoProps) {
  const sizes = {
    sm: { icon: 32, text: "text-lg" },
    md: { icon: 48, text: "text-2xl" },
    lg: { icon: 64, text: "text-3xl" },
    xl: { icon: 96, text: "text-5xl" },
  }

  const iconSize = sizes[size].icon
  const textSize = sizes[size].text

  const LogoIcon = () => (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Play Button Base - Deep Blue */}
      <defs>
        <linearGradient id="playGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <linearGradient id="playGradientDark" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#1E3A8A" floodOpacity="0.3"/>
        </filter>
      </defs>
      
      {/* Play Button Shape */}
      <path
        d="M20 15C20 10 25 8 30 11L85 45C90 48 90 55 85 58L30 92C25 95 20 93 20 88V15Z"
        fill="url(#playGradient)"
        filter="url(#shadow)"
      />
      
      {/* Inner border highlight */}
      <path
        d="M24 18C24 14 28 12 32 14L80 44C84 47 84 56 80 59L32 89C28 91 24 89 24 85V18Z"
        fill="url(#playGradientDark)"
      />

      {/* D-Pad Base - White */}
      <g transform="translate(35, 35)">
        {/* Horizontal bar */}
        <rect x="0" y="10" width="30" height="10" rx="2" fill="white" />
        {/* Vertical bar */}
        <rect x="10" y="0" width="10" height="30" rx="2" fill="white" />
        
        {/* Orange arrows */}
        {/* Up arrow */}
        <path d="M15 4L19 9H11L15 4Z" fill="#F97316" />
        {/* Down arrow */}
        <path d="M15 26L11 21H19L15 26Z" fill="#F97316" />
        {/* Left arrow */}
        <path d="M4 15L9 11V19L4 15Z" fill="#F97316" />
        {/* Right arrow */}
        <path d="M26 15L21 19V11L26 15Z" fill="#F97316" />
        
        {/* Center circle */}
        <circle cx="15" cy="15" r="3" fill="#1E40AF" />
      </g>

      {/* Rocket */}
      <g transform="translate(68, 5) rotate(45)">
        {/* Rocket body */}
        <ellipse cx="8" cy="12" rx="6" ry="10" fill="#F97316" />
        {/* Rocket tip */}
        <path d="M8 0L12 8H4L8 0Z" fill="#FB923C" />
        {/* Rocket window */}
        <circle cx="8" cy="10" r="3" fill="#BFDBFE" />
        <circle cx="8" cy="10" r="2" fill="#60A5FA" />
        {/* Rocket fins */}
        <path d="M2 18L0 24L6 20L2 18Z" fill="#EA580C" />
        <path d="M14 18L16 24L10 20L14 18Z" fill="#EA580C" />
        {/* Rocket flame */}
        <ellipse cx="8" cy="24" rx="3" ry="4" fill="#FBBF24" />
        <ellipse cx="8" cy="23" rx="2" ry="3" fill="#FDE047" />
      </g>
    </svg>
  )

  const LogoText = () => (
    <div className={`flex items-center gap-1 font-black ${textSize}`}>
      <span className="text-[#1E40AF] tracking-tight" style={{ fontFamily: "'Nunito', sans-serif" }}>
        PLAYTEST
      </span>
      <span 
        className="bg-[#F97316] text-white px-2 py-0.5 rounded-full relative"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        ID
        {/* Speech bubble tail */}
        <svg 
          className="absolute -left-1 top-1/2 -translate-y-1/2" 
          width="8" 
          height="12" 
          viewBox="0 0 8 12"
        >
          <path d="M8 0L0 6L8 12V0Z" fill="#F97316" />
        </svg>
      </span>
    </div>
  )

  if (iconOnly) {
    return animate ? (
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 0.8 }}
      >
        <LogoIcon />
      </motion.div>
    ) : (
      <LogoIcon />
    )
  }

  if (animate) {
    return (
      <div className="flex flex-col items-center gap-3">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <LogoIcon />
        </motion.div>
        {showText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <LogoText />
          </motion.div>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <LogoIcon />
      {showText && <LogoText />}
    </div>
  )
}

// Inline logo variant (icon + text horizontal)
export function PlayTestLogoInline({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { icon: 24, text: "text-sm" },
    md: { icon: 32, text: "text-lg" },
    lg: { icon: 40, text: "text-xl" },
  }

  return (
    <div className="flex items-center gap-2">
      <svg
        width={sizes[size].icon}
        height={sizes[size].icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="playGradientInline" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>
        </defs>
        
        <path
          d="M20 15C20 10 25 8 30 11L85 45C90 48 90 55 85 58L30 92C25 95 20 93 20 88V15Z"
          fill="url(#playGradientInline)"
        />
        
        <path
          d="M24 18C24 14 28 12 32 14L80 44C84 47 84 56 80 59L32 89C28 91 24 89 24 85V18Z"
          fill="#1E40AF"
        />

        <g transform="translate(35, 35)">
          <rect x="0" y="10" width="30" height="10" rx="2" fill="white" />
          <rect x="10" y="0" width="10" height="30" rx="2" fill="white" />
          <path d="M15 4L19 9H11L15 4Z" fill="#F97316" />
          <path d="M15 26L11 21H19L15 26Z" fill="#F97316" />
          <path d="M4 15L9 11V19L4 15Z" fill="#F97316" />
          <path d="M26 15L21 19V11L26 15Z" fill="#F97316" />
          <circle cx="15" cy="15" r="3" fill="#1E40AF" />
        </g>

        <g transform="translate(68, 5) rotate(45)">
          <ellipse cx="8" cy="12" rx="6" ry="10" fill="#F97316" />
          <path d="M8 0L12 8H4L8 0Z" fill="#FB923C" />
          <circle cx="8" cy="10" r="3" fill="#BFDBFE" />
          <circle cx="8" cy="10" r="2" fill="#60A5FA" />
          <path d="M2 18L0 24L6 20L2 18Z" fill="#EA580C" />
          <path d="M14 18L16 24L10 20L14 18Z" fill="#EA580C" />
          <ellipse cx="8" cy="24" rx="3" ry="4" fill="#FBBF24" />
          <ellipse cx="8" cy="23" rx="2" ry="3" fill="#FDE047" />
        </g>
      </svg>
      
      <div className={`flex items-center gap-1 font-black ${sizes[size].text}`}>
        <span className="text-[#1E40AF]">PLAYTEST</span>
        <span className="bg-[#F97316] text-white px-1.5 py-0.5 rounded-full text-[0.7em] relative">
          ID
          <svg className="absolute -left-1 top-1/2 -translate-y-1/2" width="6" height="10" viewBox="0 0 8 12">
            <path d="M8 0L0 6L8 12V0Z" fill="#F97316" />
          </svg>
        </span>
      </div>
    </div>
  )
}
