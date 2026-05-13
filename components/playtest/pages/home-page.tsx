"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Bell, Coins, Trophy, Gamepad2, TrendingUp } from "lucide-react"
import { Mascot } from "../mascot"
import { StatsCard } from "../stats-card"
import { DailyGoal } from "../daily-goal"
import { MissionCard } from "../mission-card"
import { StreakBadge } from "../streak-badge"
import { BackgroundDecor } from "../background-decor"

interface HomePageProps {
  userData: {
    name: string
    level: number
    xp: number
    nextLevelXp: number
    balance: number
    streak: number
    missionsActive: number
    missionsCompleted: number
  }
  onMissionTap?: (missionId: number) => void
}

export function HomePage({ userData, onMissionTap }: HomePageProps) {
  const [greetingText, setGreetingText] = useState("Halo")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreetingText("Selamat Pagi")
    else if (hour < 15) setGreetingText("Selamat Siang")
    else if (hour < 18) setGreetingText("Selamat Sore")
    else setGreetingText("Selamat Malam")
  }, [])

  return (
    <div className="relative h-full">
      <BackgroundDecor variant="home" />
      
      <div className="relative h-full overflow-y-auto scrollbar-hide pb-24 pt-10">
        {/* Header */}
        <div className="px-5 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{greetingText},</p>
              <h1 className="text-xl font-bold text-foreground">{userData.name} 👋</h1>
            </div>
            
            <div className="flex items-center gap-2">
              <StreakBadge streak={userData.streak} />
              <button className="relative w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center shadow-sm">
                <Bell className="w-5 h-5 text-foreground" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
            </div>
          </div>
          
          {/* Level Progress */}
          <div className="mt-3 bg-card/80 backdrop-blur-sm rounded-2xl p-3 border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-foreground">Level {userData.level}</span>
              <span className="text-xs text-muted-foreground">{userData.xp}/{userData.nextLevelXp} XP</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(userData.xp / userData.nextLevelXp) * 100}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
              />
            </div>
          </div>
        </div>
        
        {/* Mascot Greeting */}
        <div className="flex justify-center mb-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <Mascot mood="happy" size="sm" message="Yuk testing hari ini!" />
          </motion.div>
        </div>
        
        {/* Daily Goal */}
        <div className="px-5 mb-4">
          <DailyGoal current={45} target={60} xpEarned={150} />
        </div>
        
        {/* Quick Stats */}
        <div className="px-5 mb-4 grid grid-cols-2 gap-3">
          <StatsCard
            icon={<Coins className="w-4 h-4" />}
            label="Saldo"
            value={`Rp ${userData.balance.toLocaleString('id-ID')}`}
            color="accent"
            delay={0.1}
          />
          <StatsCard
            icon={<Trophy className="w-4 h-4" />}
            label="Misi Selesai"
            value={userData.missionsCompleted}
            subtext="Total selesai"
            color="success"
            delay={0.2}
          />
          <StatsCard
            icon={<Gamepad2 className="w-4 h-4" />}
            label="Misi Aktif"
            value={userData.missionsActive}
            subtext="Sedang ditest"
            color="primary"
            delay={0.3}
          />
          <StatsCard
            icon={<TrendingUp className="w-4 h-4" />}
            label="Ranking"
            value="#42"
            subtext="Minggu ini"
            color="warning"
            delay={0.4}
          />
        </div>
        
        {/* Active Missions */}
        <div className="px-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Misi Aktif</h2>
            <button className="text-sm text-primary font-semibold">
              Lihat Semua →
            </button>
          </div>
          
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <MissionCard
                id={1}
                appName="Super Puzzle Quest"
                appIcon="🧩"
                developer="GameDev Studio"
                progress={90}
                maxProgress={180}
                dayProgress={5}
                maxDays={14}
                reward={10000}
                status="active"
                rating={4.8}
                downloads="50K+"
                onTap={() => onMissionTap?.(1)}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <MissionCard
                id={2}
                appName="Finance Tracker Pro"
                appIcon="💰"
                developer="FinTech Labs"
                progress={180}
                maxProgress={180}
                dayProgress={14}
                maxDays={14}
                reward={10000}
                status="completed"
                rating={4.5}
                downloads="100K+"
                onTap={() => onMissionTap?.(2)}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
