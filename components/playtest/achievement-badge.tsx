"use client"

import { motion } from "framer-motion"

interface AchievementBadgeProps {
  icon: string
  name: string
  description: string
  unlocked: boolean
  progress?: number
  maxProgress?: number
}

export function AchievementBadge({ 
  icon, 
  name, 
  description, 
  unlocked, 
  progress,
  maxProgress 
}: AchievementBadgeProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`flex flex-col items-center p-3 rounded-2xl border ${
        unlocked 
          ? "bg-gradient-to-br from-accent/20 to-accent/5 border-accent/30" 
          : "bg-muted/50 border-border grayscale"
      }`}
    >
      <div className={`text-3xl mb-1 ${!unlocked && "opacity-50"}`}>
        {icon}
      </div>
      <p className={`text-xs font-bold text-center ${unlocked ? "text-foreground" : "text-muted-foreground"}`}>
        {name}
      </p>
      
      {!unlocked && progress !== undefined && maxProgress !== undefined && (
        <div className="w-full mt-2">
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary/50 rounded-full"
              style={{ width: `${Math.min((progress / maxProgress) * 100, 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-0.5">
            {progress}/{maxProgress}
          </p>
        </div>
      )}
      
      {unlocked && (
        <p className="text-[10px] text-accent-foreground mt-1">
          Unlocked!
        </p>
      )}
    </motion.div>
  )
}
