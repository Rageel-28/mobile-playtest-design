"use client"

import { motion } from "framer-motion"
import { Target, Zap } from "lucide-react"

interface DailyGoalProps {
  current: number
  target: number
  xpEarned: number
}

export function DailyGoal({ current, target, xpEarned }: DailyGoalProps) {
  const progress = Math.min((current / target) * 100, 100)
  const isComplete = current >= target
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-4 text-primary-foreground shadow-xl shadow-primary/30 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <span className="font-bold text-base">Target Harian</span>
          </div>
          
          <div className="flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-full">
            <Zap className="w-4 h-4 text-accent" />
            <span className="font-bold text-sm">{xpEarned} XP</span>
          </div>
        </div>
        
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-4xl font-black">
            {current}
          </span>
          <span className="text-lg opacity-80">/ {target} menit</span>
        </div>
        
        {/* Progress Bar */}
        <div className="h-3 bg-white/20 rounded-full overflow-hidden mb-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full ${isComplete ? "bg-accent" : "bg-white"}`}
          />
          {!isComplete && (
            <motion.div
              className="h-full w-2 bg-white/50 rounded-full absolute top-0"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>
        
        <p className="text-sm opacity-90">
          {isComplete 
            ? "Target harian tercapai! Lanjutkan untuk bonus XP!" 
            : `Tinggal ${target - current} menit lagi untuk mencapai target!`
          }
        </p>
      </div>
    </motion.div>
  )
}
