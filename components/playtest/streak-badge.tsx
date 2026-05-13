"use client"

import { motion } from "framer-motion"
import { Flame } from "lucide-react"

interface StreakBadgeProps {
  streak: number
  isActive?: boolean
}

export function StreakBadge({ streak, isActive = true }: StreakBadgeProps) {
  return (
    <motion.div
      animate={isActive ? { scale: [1, 1.1, 1] } : {}}
      transition={{ duration: 1.5, repeat: Infinity }}
      className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${
        isActive 
          ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30" 
          : "bg-muted text-muted-foreground"
      }`}
    >
      <Flame className={`w-4 h-4 ${isActive ? "text-yellow-300" : ""}`} />
      <span className="text-sm font-bold">{streak}</span>
    </motion.div>
  )
}
