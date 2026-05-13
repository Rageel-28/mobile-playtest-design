"use client"

import { motion } from "framer-motion"
import { Clock, Coins, ChevronRight, CheckCircle2, Play, Star, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MissionCardProps {
  id: number
  appName: string
  appIcon: string
  developer: string
  progress: number
  maxProgress: number
  dayProgress: number
  maxDays: number
  reward: number
  status: "active" | "completed" | "pending"
  previewImage?: string
  rating?: number
  downloads?: string
  onTap?: () => void
}

export function MissionCard({
  appName,
  appIcon,
  developer,
  progress,
  maxProgress,
  dayProgress,
  maxDays,
  reward,
  status,
  previewImage,
  rating = 4.5,
  downloads = "10K+",
  onTap
}: MissionCardProps) {
  const progressPercent = (progress / maxProgress) * 100
  
  const statusColors = {
    active: "bg-primary text-primary-foreground",
    completed: "bg-emerald-500 text-white",
    pending: "bg-amber-500 text-white"
  }
  
  const statusText = {
    active: "Aktif",
    completed: "Selesai",
    pending: "Pending"
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onTap}
      className="bg-card rounded-3xl shadow-lg border border-border overflow-hidden cursor-pointer"
    >
      {/* Preview Image Banner */}
      {previewImage && (
        <div className="relative h-32 bg-gradient-to-br from-primary/30 to-secondary/50">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card/80" />
          
          {/* Status Badge on Image */}
          <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold ${statusColors[status]}`}>
            {statusText[status]}
          </div>
          
          {/* Reward Badge on Image */}
          <div className="absolute top-3 right-3 bg-accent/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
            <Coins className="w-3 h-3 text-accent-foreground" />
            <span className="text-xs font-bold text-accent-foreground">Rp {reward.toLocaleString('id-ID')}</span>
          </div>
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          {/* App Icon */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center text-2xl shadow-md">
            {appIcon}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-base text-foreground truncate">{appName}</h3>
            <p className="text-xs text-muted-foreground">{developer}</p>
            
            {/* Rating & Downloads Row */}
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span className="text-xs font-medium text-muted-foreground">{rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Download className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{downloads}</span>
              </div>
            </div>
          </div>
          
          {/* No preview image - show status badge here */}
          {!previewImage && (
            <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusColors[status]}`}>
              {statusText[status]}
            </div>
          )}
        </div>
        
        {/* Progress Section */}
        <div className="space-y-2">
          {/* Time Progress */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>Waktu Testing Hari Ini</span>
            </div>
            <span className="font-bold text-foreground">
              {Math.floor(progress / 60)}m / {Math.floor(maxProgress / 60)}m
            </span>
          </div>
          
          <div className="h-2.5 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`h-full rounded-full ${
                status === "completed" ? "bg-emerald-500" : "bg-primary"
              }`}
            />
          </div>
          
          {/* Day Progress Dots */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Hari {dayProgress}/{maxDays}</span>
            <div className="flex gap-1">
              {Array.from({ length: maxDays }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full ${
                    i < dayProgress ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Action Button */}
        <div className="mt-3">
          {status === "active" ? (
            <Button className="w-full h-10 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/30">
              <Play className="w-4 h-4 mr-2" />
              Lanjutkan Testing
              <ChevronRight className="w-4 h-4 ml-auto" />
            </Button>
          ) : status === "completed" ? (
            <Button variant="secondary" className="w-full h-10 rounded-xl font-bold" disabled>
              <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" />
              Selesai - Reward Diterima
            </Button>
          ) : (
            <Button variant="outline" className="w-full h-10 rounded-xl font-bold" disabled>
              <Clock className="w-4 h-4 mr-2" />
              Menunggu Approval
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
