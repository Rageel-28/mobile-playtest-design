"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface StatsCardProps {
  icon: ReactNode
  label: string
  value: string | number
  subtext?: string
  color?: "primary" | "success" | "accent" | "warning"
  delay?: number
}

export function StatsCard({ 
  icon, 
  label, 
  value, 
  subtext, 
  color = "primary",
  delay = 0 
}: StatsCardProps) {
  const colorClasses = {
    primary: "from-primary/20 to-primary/5 border-primary/30",
    success: "from-success/20 to-success/5 border-success/30",
    accent: "from-accent/20 to-accent/5 border-accent/30",
    warning: "from-warning/20 to-warning/5 border-warning/30"
  }
  
  const iconColorClasses = {
    primary: "text-primary bg-primary/20",
    success: "text-success bg-success/20",
    accent: "text-accent bg-accent/20",
    warning: "text-warning bg-warning/20"
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
      className={`bg-gradient-to-br ${colorClasses[color]} border rounded-2xl p-3`}
    >
      <div className="flex items-start gap-2">
        <div className={`w-8 h-8 rounded-xl ${iconColorClasses[color]} flex items-center justify-center`}>
          {icon}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-[10px] text-muted-foreground font-medium truncate">{label}</p>
          <p className="text-sm font-bold text-foreground truncate">
            {value}
          </p>
          {subtext && (
            <p className="text-[10px] text-muted-foreground truncate">{subtext}</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
