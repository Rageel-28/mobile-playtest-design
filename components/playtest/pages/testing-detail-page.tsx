"use client"

import { motion } from "framer-motion"
import { 
  ArrowLeft, Clock, Calendar, Coins, Play, Pause, 
  CheckCircle2, ExternalLink, Info, Star, Download
} from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mascot } from "../mascot"

interface TestingDetailPageProps {
  mission: {
    id: number
    appName: string
    appIcon: string
    developer: string
    packageName: string
    progress: number
    maxProgress: number
    dayProgress: number
    maxDays: number
    reward: number
    status: "active" | "completed" | "pending"
    dailyProgress: number[]
    previewImage?: string
    rating?: number
    downloads?: string
  }
  onBack: () => void
}

export function TestingDetailPage({ mission, onBack }: TestingDetailPageProps) {
  const [isTracking, setIsTracking] = useState(false)
  const [currentTime, setCurrentTime] = useState(mission.progress)
  
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTracking) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= mission.maxProgress) {
            setIsTracking(false)
            return mission.maxProgress
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTracking, mission.maxProgress])

  const progressPercent = (currentTime / mission.maxProgress) * 100
  const isComplete = currentTime >= mission.maxProgress

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="relative h-full bg-background overflow-y-auto scrollbar-hide">
      {/* Header with Preview Image */}
      <div className="relative">
        {/* Preview Image Banner */}
        {mission.previewImage && (
          <div className="relative h-48 bg-gradient-to-br from-primary/40 to-secondary/60">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
          </div>
        )}
        
        {/* Back Button - Floating */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm border border-border flex items-center justify-center shadow-lg z-10"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </motion.button>
        
        {/* App Info Card - Overlapping */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative -mt-16 mx-5 bg-card rounded-3xl p-4 border border-border shadow-xl z-10"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center text-3xl shadow-lg">
              {mission.appIcon}
            </div>
            
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-bold text-foreground">{mission.appName}</h1>
              <p className="text-sm text-muted-foreground">{mission.developer}</p>
              
              {/* Rating & Downloads */}
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-medium text-muted-foreground">{mission.rating || 4.5}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{mission.downloads || "50K+"}</span>
                </div>
              </div>
            </div>
            
            {/* Reward Badge */}
            <div className="bg-accent/20 px-3 py-1.5 rounded-full">
              <div className="flex items-center gap-1">
                <Coins className="w-4 h-4 text-accent" />
                <span className="text-sm font-bold text-accent">Rp {mission.reward.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground mt-3 font-mono">{mission.packageName}</p>
        </motion.div>
      </div>
      
      <div className="px-5 py-4 pb-8">
        {/* Live Tracking Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-3xl p-5 mb-4 relative overflow-hidden ${
            isTracking 
              ? "bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground" 
              : isComplete
                ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white"
                : "bg-card border border-border"
          }`}
        >
          {/* Background animation */}
          {isTracking && (
            <>
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-1/2 translate-x-1/2"
              />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-1/2 -translate-x-1/2"
              />
            </>
          )}
          
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isTracking ? "bg-white animate-pulse" : isComplete ? "bg-white" : "bg-muted-foreground"}`} />
                <span className={`font-bold ${isTracking || isComplete ? "" : "text-foreground"}`}>
                  {isTracking ? "Tracking Aktif" : isComplete ? "Selesai Hari Ini!" : "Auto-Tracking"}
                </span>
              </div>
              
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${isTracking || isComplete ? "bg-white/20" : "bg-muted"}`}>
                <Calendar className={`w-3.5 h-3.5 ${isTracking || isComplete ? "" : "text-muted-foreground"}`} />
                <span className={`text-xs font-semibold ${isTracking || isComplete ? "" : "text-foreground"}`}>
                  Hari {mission.dayProgress}/{mission.maxDays}
                </span>
              </div>
            </div>
            
            {/* Timer Display */}
            <div className="text-center mb-4">
              <motion.p 
                animate={isTracking ? { scale: [1, 1.02, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
                className={`text-5xl font-black ${isTracking || isComplete ? "" : "text-foreground"}`}
              >
                {formatTime(currentTime)}
              </motion.p>
              <p className={`text-sm ${isTracking || isComplete ? "opacity-80" : "text-muted-foreground"}`}>
                dari {formatTime(mission.maxProgress)} target
              </p>
            </div>
            
            {/* Progress Bar */}
            <div className={`h-3 rounded-full overflow-hidden mb-4 ${isTracking || isComplete ? "bg-white/30" : "bg-muted"}`}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className={`h-full rounded-full ${isComplete ? "bg-white" : isTracking ? "bg-white" : "bg-primary"}`}
              />
              {!isComplete && isTracking && (
                <motion.div
                  className="h-full w-2 bg-white/50 rounded-full absolute top-0"
                  animate={{ left: [`${progressPercent}%`, `${Math.min(progressPercent + 5, 100)}%`] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                />
              )}
            </div>
            
            {/* Action Button */}
            {!isComplete ? (
              <Button
                onClick={() => setIsTracking(!isTracking)}
                className={`w-full h-14 rounded-2xl font-bold text-lg shadow-lg ${
                  isTracking 
                    ? "bg-white/20 hover:bg-white/30 text-primary-foreground" 
                    : "bg-white hover:bg-white/90 text-primary"
                }`}
              >
                {isTracking ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    Pause Tracking
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Mulai Tracking
                  </>
                )}
              </Button>
            ) : (
              <div className="flex items-center justify-center gap-2 py-3">
                <CheckCircle2 className="w-6 h-6" />
                <span className="font-bold text-lg">Target Hari Ini Tercapai!</span>
              </div>
            )}
          </div>
        </motion.div>
        
        {/* Mascot Message */}
        {isTracking && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center mb-4"
          >
            <Mascot mood="excited" size="sm" message="Tracking sedang berjalan!" />
          </motion.div>
        )}
        
        {/* 14 Days Progress Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-3xl p-4 border border-border mb-4"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">Progress 14 Hari</h3>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 14 }).map((_, i) => {
              const dayNum = i + 1
              const isCompleted = i < mission.dayProgress
              const isToday = i === mission.dayProgress - 1
              const progress = mission.dailyProgress[i] || 0
              
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className={`aspect-square rounded-xl flex items-center justify-center text-xs font-bold relative ${
                    isCompleted 
                      ? "bg-primary text-primary-foreground" 
                      : isToday 
                        ? "bg-primary/20 text-primary border-2 border-primary"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {dayNum}
                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-success bg-card rounded-full" />
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>
          
          <div className="flex items-center gap-4 mt-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-primary" />
              <span className="text-muted-foreground">Selesai</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-primary/20 border border-primary" />
              <span className="text-muted-foreground">Hari Ini</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-muted" />
              <span className="text-muted-foreground">Belum</span>
            </div>
          </div>
        </motion.div>
        
        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-secondary/50 rounded-3xl p-4 mb-4"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Cara Kerja Auto-Tracking:</p>
              <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Buka aplikasi yang sedang ditest</li>
                <li>Gunakan aplikasi seperti biasa</li>
                <li>Sistem akan otomatis melacak durasi penggunaan</li>
                <li>Capai target harian 3 menit selama 14 hari</li>
              </ol>
            </div>
          </div>
        </motion.div>
        
        {/* Open App Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            variant="outline"
            className="w-full h-14 rounded-2xl font-bold text-base border-2"
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            Buka Aplikasi di Play Store
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
