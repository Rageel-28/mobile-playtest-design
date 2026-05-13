"use client"

import { motion } from "framer-motion"
import { Search, Star, Users, Clock, Coins, ChevronRight, Download } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { BackgroundDecor } from "../background-decor"

const availableMissions = [
  {
    id: 1,
    appName: "Battle Arena",
    appIcon: "⚔️",
    category: "Game",
    developer: "Combat Games",
    reward: 10000,
    duration: 14,
    slots: 5,
    maxSlots: 20,
    rating: 4.8,
    difficulty: "Easy",
    previewImage: "/images/apps/battle-arena.jpg",
    downloads: "500K+"
  },
  {
    id: 2,
    appName: "Photo Editor Pro",
    appIcon: "📸",
    category: "Tools",
    developer: "Creative Labs",
    reward: 10000,
    duration: 14,
    slots: 12,
    maxSlots: 30,
    rating: 4.5,
    difficulty: "Medium",
    previewImage: "/images/apps/photo-editor.jpg",
    downloads: "1M+"
  },
  {
    id: 3,
    appName: "Meditation Daily",
    appIcon: "🧘",
    category: "Health",
    developer: "Wellness Apps",
    reward: 10000,
    duration: 14,
    slots: 8,
    maxSlots: 15,
    rating: 4.9,
    difficulty: "Easy",
    previewImage: "/images/apps/meditation-app.jpg",
    downloads: "200K+"
  },
  {
    id: 4,
    appName: "Crypto Tracker",
    appIcon: "₿",
    category: "Finance",
    developer: "BlockChain Inc",
    reward: 10000,
    duration: 14,
    slots: 2,
    maxSlots: 10,
    rating: 4.3,
    difficulty: "Hard",
    previewImage: "/images/apps/crypto-tracker.jpg",
    downloads: "750K+"
  },
]

const categories = ["Semua", "Game", "Tools", "Health", "Finance", "Social"]

export function ExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua")
  const [searchQuery, setSearchQuery] = useState("")
  
  const filteredMissions = availableMissions.filter(mission => {
    const matchesCategory = selectedCategory === "Semua" || mission.category === selectedCategory
    const matchesSearch = mission.appName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "text-emerald-600 bg-emerald-500/20"
      case "Medium": return "text-amber-600 bg-amber-500/20"
      case "Hard": return "text-red-600 bg-red-500/20"
      default: return "text-muted-foreground bg-muted"
    }
  }

  return (
    <div className="relative h-full">
      <BackgroundDecor variant="explore" />
      
      <div className="relative h-full overflow-y-auto scrollbar-hide pb-24 pt-10">
        {/* Header */}
        <div className="px-5 mb-4">
          <h1 className="text-2xl font-bold text-foreground">Jelajahi Misi</h1>
        </div>
        
        {/* Search Bar */}
        <div className="px-5 mb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Cari aplikasi untuk ditest..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-2xl bg-card border-2 border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>
        
        {/* Category Pills */}
        <div className="px-5 mb-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "bg-card text-muted-foreground border border-border hover:bg-secondary"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
        
        {/* Available Missions - Play Store Style */}
        <div className="px-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">
              {filteredMissions.length} misi tersedia
            </p>
            <button className="text-sm text-primary font-semibold">
              Urutkan
            </button>
          </div>
          
          {filteredMissions.map((mission, index) => (
            <motion.div
              key={mission.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-3xl shadow-lg border border-border overflow-hidden mb-4"
            >
              {/* Preview Image Banner */}
              <div className="relative h-28 bg-gradient-to-br from-primary/30 to-secondary/50">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card/90" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-card/90 backdrop-blur-sm text-xs font-bold text-foreground">
                  {mission.category}
                </div>
                
                {/* Difficulty Badge */}
                <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold ${getDifficultyColor(mission.difficulty)}`}>
                  {mission.difficulty}
                </div>
                
                {/* Reward Badge on Image */}
                <div className="absolute bottom-3 right-3 bg-accent/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Coins className="w-3 h-3 text-accent-foreground" />
                  <span className="text-xs font-bold text-accent-foreground">Rp {mission.reward.toLocaleString('id-ID')}</span>
                </div>
                
                {/* Slots Info */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-card/80 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Users className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs font-medium text-foreground">{mission.maxSlots - mission.slots} slot tersisa</span>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  {/* App Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center text-2xl shadow-md">
                    {mission.appIcon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base text-foreground truncate">{mission.appName}</h3>
                    <p className="text-xs text-muted-foreground">{mission.developer}</p>
                    
                    {/* Stats Row */}
                    <div className="flex items-center gap-3 mt-1.5">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-medium text-muted-foreground">{mission.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{mission.downloads}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{mission.duration} hari</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Slot Progress Bar */}
                <div className="mb-3">
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${((mission.maxSlots - mission.slots) / mission.maxSlots) * 100}%` }}
                    />
                  </div>
                </div>
                
                {/* Action Button */}
                <Button className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/30">
                  Daftar Sekarang
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
