"use client"

import { motion } from "framer-motion"
import { Wallet, ArrowUpRight, ArrowDownLeft, History, Smartphone, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { BackgroundDecor } from "../background-decor"

const transactions = [
  {
    id: 1,
    type: "income",
    title: "Misi Super Puzzle Quest",
    amount: 10000,
    date: "Hari ini, 14:30",
    status: "completed"
  },
  {
    id: 2,
    type: "withdrawal",
    title: "Penarikan ke GoPay",
    amount: -50000,
    date: "Kemarin, 10:15",
    status: "completed"
  },
  {
    id: 3,
    type: "income",
    title: "Misi Finance Tracker Pro",
    amount: 10000,
    date: "2 hari lalu",
    status: "completed"
  },
  {
    id: 4,
    type: "income",
    title: "Misi Cooking Master",
    amount: 10000,
    date: "3 hari lalu",
    status: "completed"
  },
  {
    id: 5,
    type: "withdrawal",
    title: "Penarikan ke DANA",
    amount: -100000,
    date: "1 minggu lalu",
    status: "pending"
  },
]

const withdrawMethods = [
  { id: "gopay", name: "GoPay", icon: Smartphone, color: "bg-green-500" },
  { id: "dana", name: "DANA", icon: Smartphone, color: "bg-blue-500" },
  { id: "ovo", name: "OVO", icon: Smartphone, color: "bg-purple-500" },
  { id: "bank", name: "Bank Transfer", icon: Building, color: "bg-gray-500" },
]

export function WalletPage() {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const balance = 375000
  const pendingBalance = 125000

  return (
    <div className="relative h-full">
      <BackgroundDecor variant="wallet" />
      
      <div className="relative h-full overflow-y-auto scrollbar-hide pb-24 pt-10">
        {/* Header */}
        <div className="px-5 mb-4">
          <h1 className="text-2xl font-bold text-foreground">Saldo Saya 💰</h1>
        </div>
        
        {/* Balance Card */}
        <div className="px-5 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary via-primary to-primary/80 rounded-3xl p-5 text-primary-foreground shadow-xl shadow-primary/30 relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-5 h-5 opacity-80" />
                <span className="text-sm opacity-80">Saldo Tersedia</span>
              </div>
              
              <motion.p 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="text-3xl font-black mb-1"
              >
                Rp {balance.toLocaleString('id-ID')}
              </motion.p>
              
              <p className="text-sm opacity-70">
                Pending: <span className="font-semibold">Rp {pendingBalance.toLocaleString('id-ID')}</span>
              </p>
            </div>
          </motion.div>
        </div>
        
        {/* Action Buttons */}
        <div className="px-5 mb-6 flex gap-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <Button 
              onClick={() => setShowWithdrawModal(true)}
              className="w-full h-14 rounded-2xl bg-card hover:bg-secondary text-foreground border-2 border-border font-bold text-base shadow-lg"
            >
              <ArrowUpRight className="w-5 h-5 mr-2" />
              Tarik Saldo
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Button className="h-14 w-14 rounded-2xl bg-card hover:bg-secondary text-foreground border-2 border-border shadow-lg">
              <History className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
        
        {/* Withdrawal Methods */}
        {showWithdrawModal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-5 mb-6"
          >
            <div className="bg-card rounded-3xl p-4 border border-border shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-foreground">Pilih Metode Penarikan</h3>
                <button 
                  onClick={() => setShowWithdrawModal(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {withdrawMethods.map((method, index) => (
                  <motion.button
                    key={method.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl ${method.color} flex items-center justify-center text-white`}>
                      <method.icon className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-sm text-foreground">{method.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Transaction History */}
        <div className="px-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Transaksi Terakhir</h2>
            <button className="text-sm text-primary font-semibold">
              Lihat Semua →
            </button>
          </div>
          
          <div className="space-y-2">
            {transactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  transaction.type === "income" 
                    ? "bg-success/20 text-success" 
                    : "bg-muted text-muted-foreground"
                }`}>
                  {transaction.type === "income" 
                    ? <ArrowDownLeft className="w-5 h-5" />
                    : <ArrowUpRight className="w-5 h-5" />
                  }
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">{transaction.title}</p>
                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
                </div>
                
                <div className="text-right">
                  <p className={`font-bold text-sm ${
                    transaction.amount > 0 ? "text-success" : "text-foreground"
                  }`}>
                    {transaction.amount > 0 ? "+" : ""}Rp {Math.abs(transaction.amount).toLocaleString('id-ID')}
                  </p>
                  {transaction.status === "pending" && (
                    <span className="text-[10px] text-amber-500 font-semibold">Pending</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
