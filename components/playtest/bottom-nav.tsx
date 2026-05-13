"use client"

import { motion } from "framer-motion"
import { Home, ListTodo, Wallet, User, Search } from "lucide-react"

interface BottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = [
  { id: "home", icon: Home, label: "Beranda" },
  { id: "missions", icon: ListTodo, label: "Misi" },
  { id: "explore", icon: Search, label: "Jelajah" },
  { id: "wallet", icon: Wallet, label: "Saldo" },
  { id: "profile", icon: User, label: "Profil" },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border pb-6 pt-2 px-2 z-40">
      <motion.div 
        className="flex justify-around items-center"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 20 }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          const Icon = tab.icon
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-xl transition-all ${
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 ${isActive ? "stroke-[2.5]" : ""}`} />
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -inset-2 bg-primary/10 rounded-xl -z-10"
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  />
                )}
              </div>
              <span className={`text-[10px] font-semibold ${isActive ? "text-primary" : ""}`}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </motion.div>
    </div>
  )
}
