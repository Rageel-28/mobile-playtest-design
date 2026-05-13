"use client"

import { motion } from "framer-motion"
import { 
  Settings, ChevronRight, Bell, Shield, HelpCircle, 
  LogOut, Star, Trophy, Flame, Gift, Medal
} from "lucide-react"
import { AchievementBadge } from "../achievement-badge"
import { Mascot } from "../mascot"
import { BackgroundDecor } from "../background-decor"

interface ProfilePageProps {
  userData: {
    name: string
    email: string
    level: number
    xp: number
    nextLevelXp: number
    streak: number
    totalEarnings: number
    missionsCompleted: number
    joinDate: string
  }
  onLogout?: () => void
}

const achievements = [
  { icon: "🚀", name: "Pemula", description: "Selesaikan misi pertama", unlocked: true },
  { icon: "🔥", name: "On Fire", description: "7 hari berturut-turut", unlocked: true },
  { icon: "💎", name: "Diamond", description: "100 misi selesai", unlocked: false, progress: 42, maxProgress: 100 },
  { icon: "🏆", name: "Champion", description: "Top 10 minggu ini", unlocked: false, progress: 15, maxProgress: 10 },
  { icon: "⭐", name: "Rising Star", description: "Rating 4.5+", unlocked: true },
  { icon: "🎯", name: "Perfectionist", description: "100% completion rate", unlocked: false, progress: 85, maxProgress: 100 },
]

const menuItems = [
  { icon: Bell, label: "Notifikasi", badge: 3 },
  { icon: Shield, label: "Keamanan Akun" },
  { icon: Star, label: "Nilai Aplikasi" },
  { icon: Gift, label: "Referral & Bonus" },
  { icon: HelpCircle, label: "Bantuan" },
  { icon: Settings, label: "Pengaturan" },
]

export function ProfilePage({ userData, onLogout }: ProfilePageProps) {
  const levelProgress = (userData.xp / userData.nextLevelXp) * 100

  return (
    <div className="relative h-full">
      <BackgroundDecor variant="profile" />
      
      <div className="relative h-full overflow-y-auto scrollbar-hide pb-24 pt-10">
        {/* Header with Profile */}
        <div className="px-5 mb-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Profil Saya</h1>
            <button className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center shadow-sm">
              <Settings className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
        
        {/* Profile Card */}
        <div className="px-5 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-3xl p-5 border border-border shadow-lg"
          >
            {/* Avatar with Mascot */}
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center overflow-hidden">
                  <Mascot mood="happy" size="sm" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-xs font-black border-2 border-card">
                  {userData.level}
                </div>
              </div>
              
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground">{userData.name}</h2>
                <p className="text-sm text-muted-foreground">{userData.email}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Bergabung sejak {userData.joinDate}</p>
              </div>
            </div>
            
            {/* Level Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-foreground">Level {userData.level}</span>
                <span className="text-xs text-muted-foreground">{userData.xp} / {userData.nextLevelXp} XP</span>
              </div>
              <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${levelProgress}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
                />
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-gradient-to-br from-orange-500/20 to-orange-500/5 rounded-2xl">
                <div className="flex items-center justify-center mb-1">
                  <Flame className="w-5 h-5 text-orange-500" />
                </div>
                <p className="text-lg font-black text-foreground">{userData.streak}</p>
                <p className="text-[10px] text-muted-foreground">Streak</p>
              </div>
              
              <div className="text-center p-3 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl">
                <div className="flex items-center justify-center mb-1">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <p className="text-lg font-black text-foreground">{userData.missionsCompleted}</p>
                <p className="text-[10px] text-muted-foreground">Misi</p>
              </div>
              
              <div className="text-center p-3 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl">
                <div className="flex items-center justify-center mb-1">
                  <Medal className="w-5 h-5 text-accent" />
                </div>
                <p className="text-lg font-black text-foreground">Rp {(userData.totalEarnings / 1000).toFixed(0)}k</p>
                <p className="text-[10px] text-muted-foreground">Earning</p>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Achievements Section */}
        <div className="px-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Achievements 🏅</h2>
            <button className="text-sm text-primary font-semibold">Lihat Semua</button>
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <AchievementBadge {...achievement} />
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Menu Items */}
        <div className="px-5 mb-6">
          <div className="bg-card rounded-3xl border border-border overflow-hidden">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="w-full flex items-center gap-3 p-4 hover:bg-secondary transition-colors border-b border-border last:border-0"
              >
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-foreground" />
                </div>
                <span className="flex-1 text-left font-semibold text-foreground">{item.label}</span>
                {item.badge && (
                  <span className="w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-xs font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </motion.button>
            ))}
          </div>
        </div>
        
        {/* Logout Button */}
        <div className="px-5">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-destructive/10 text-destructive font-bold"
          >
            <LogOut className="w-5 h-5" />
            Keluar
          </button>
        </div>
      </div>
    </div>
  )
}
