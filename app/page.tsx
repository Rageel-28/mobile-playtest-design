"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { MobileFrame } from "@/components/playtest/mobile-frame"
import { BottomNav } from "@/components/playtest/bottom-nav"
import { HomePage } from "@/components/playtest/pages/home-page"
import { MissionsPage } from "@/components/playtest/pages/missions-page"
import { ExplorePage } from "@/components/playtest/pages/explore-page"
import { WalletPage } from "@/components/playtest/pages/wallet-page"
import { ProfilePage } from "@/components/playtest/pages/profile-page"
import { TestingDetailPage } from "@/components/playtest/pages/testing-detail-page"
import { WelcomePage } from "@/components/playtest/pages/welcome-page"
import { LoginPage } from "@/components/playtest/pages/login-page"
import { SplashScreen } from "@/components/playtest/splash-screen"
import { ConfettiEffect } from "@/components/playtest/confetti-effect"

type AppScreen = "splash" | "welcome" | "login" | "main"

// Mock user data
const mockUserData = {
  name: "Budi Tester",
  email: "budi@playtest.id",
  level: 12,
  xp: 2450,
  nextLevelXp: 3000,
  balance: 375000,
  streak: 7,
  missionsActive: 3,
  missionsCompleted: 42,
  totalEarnings: 4250000,
  joinDate: "Januari 2026"
}

// Mock mission for detail view
const mockMission = {
  id: 1,
  appName: "Super Puzzle Quest",
  appIcon: "🧩",
  developer: "GameDev Studio",
  packageName: "com.gamedev.superpuzzle",
  progress: 90,
  maxProgress: 180,
  dayProgress: 5,
  maxDays: 14,
  reward: 10000,
  status: "active" as const,
  dailyProgress: [180, 180, 180, 180, 90, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  previewImage: "/images/apps/puzzle-game.jpg",
  rating: 4.8,
  downloads: "50K+"
}

export default function PlayTestMobileApp() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("splash")
  const [activeTab, setActiveTab] = useState("home")
  const [showConfetti, setShowConfetti] = useState(false)
  const [showMissionDetail, setShowMissionDetail] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Check if user has seen welcome screen before
  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem("playtest_welcome_seen")
    const isUserLoggedIn = localStorage.getItem("playtest_logged_in")
    
    if (isUserLoggedIn === "true") {
      setIsLoggedIn(true)
      // Show splash then go to main
      setTimeout(() => {
        setCurrentScreen("main")
      }, 2500)
    } else if (hasSeenWelcome === "true") {
      // User has seen welcome but not logged in, show splash then login
      setTimeout(() => {
        setCurrentScreen("login")
      }, 2500)
    } else {
      // New user, show splash then welcome
      setTimeout(() => {
        setCurrentScreen("welcome")
      }, 2500)
    }
  }, [])

  const handleWelcomeGetStarted = () => {
    localStorage.setItem("playtest_welcome_seen", "true")
    setCurrentScreen("login")
  }

  const handleWelcomeLogin = () => {
    localStorage.setItem("playtest_welcome_seen", "true")
    setCurrentScreen("login")
  }

  const handleLogin = (email: string, password: string) => {
    // Simulate login
    localStorage.setItem("playtest_logged_in", "true")
    setIsLoggedIn(true)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
    setCurrentScreen("main")
  }

  const handleRegister = (data: { name: string; email: string; phone: string; password: string }) => {
    // Simulate registration
    localStorage.setItem("playtest_logged_in", "true")
    setIsLoggedIn(true)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
    setCurrentScreen("main")
  }

  const handleBackFromLogin = () => {
    setCurrentScreen("welcome")
  }

  const handleMissionTap = (missionId: number) => {
    if (missionId === 1) {
      setShowMissionDetail(true)
    }
  }

  const handleBackFromDetail = () => {
    setShowMissionDetail(false)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  const handleLogout = () => {
    localStorage.removeItem("playtest_logged_in")
    setIsLoggedIn(false)
    setCurrentScreen("login")
  }

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  }

  return (
    <>
      <ConfettiEffect trigger={showConfetti} />
      
      <MobileFrame>
        <AnimatePresence mode="wait">
          {/* Splash Screen */}
          {currentScreen === "splash" && (
            <motion.div
              key="splash"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <SplashScreen />
            </motion.div>
          )}

          {/* Welcome Screen */}
          {currentScreen === "welcome" && (
            <motion.div
              key="welcome"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="h-full"
            >
              <WelcomePage 
                onGetStarted={handleWelcomeGetStarted}
                onLogin={handleWelcomeLogin}
              />
            </motion.div>
          )}

          {/* Login Screen */}
          {currentScreen === "login" && (
            <motion.div
              key="login"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="h-full"
            >
              <LoginPage 
                onLogin={handleLogin}
                onRegister={handleRegister}
                onBack={handleBackFromLogin}
              />
            </motion.div>
          )}

          {/* Main App */}
          {currentScreen === "main" && (
            <>
              {showMissionDetail ? (
                <motion.div
                  key="detail"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="h-full"
                >
                  <TestingDetailPage 
                    mission={mockMission} 
                    onBack={handleBackFromDetail} 
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={activeTab}
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="h-full"
                >
                  {activeTab === "home" && (
                    <HomePage userData={mockUserData} onMissionTap={handleMissionTap} />
                  )}
                  {activeTab === "missions" && <MissionsPage />}
                  {activeTab === "explore" && <ExplorePage />}
                  {activeTab === "wallet" && <WalletPage />}
                  {activeTab === "profile" && (
                    <ProfilePage userData={mockUserData} onLogout={handleLogout} />
                  )}
                </motion.div>
              )}
              
              {!showMissionDetail && (
                <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
              )}
            </>
          )}
        </AnimatePresence>
      </MobileFrame>
    </>
  )
}
