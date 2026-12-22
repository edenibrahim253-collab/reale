"use client"

import { useState, useEffect } from "react"
import { useTranslation } from "@/i18n-context"

export default function DashboardPage() {
  const { t } = useTranslation()
  const [user, setUser] = useState<any>(null)
  const [properties, setProperties] = useState<any[]>([])
  const [notifications, setNotifications] = useState<any[]>([])

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      setUser(JSON.parse(localStorage.getItem("user") || "null"))
    }
  }, [])

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch("/api/properties", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        const data = await response.json()
        setProperties(data)
      } catch (err) {
        console.error("Failed to fetch properties")
      }
    }
    fetchProperties()
  }, [])

  useEffect(() => {
    setNotifications([
      { id: "1", type: "new_booking", message: t("newBookingReceived") },
      { id: "2", type: "new_message", message: t("newMessageFromClient") },
    ])
  }, [t])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-secondary">{t("pleaseSignInFirst")}</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-secondary">
            {t("dashboard")}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-muted text-sm">
              Welcome, {user.name}
            </span>
            <button
              onClick={() => {
                localStorage.removeItem("token")
                localStorage.removeItem("user")
                window.location.href = "/login"
              }}
              className="text-sm text-primary hover:underline"
            >
              {t("logout")}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="border rounded-lg border-border p-4">
            <p className="text-muted text-sm mb-1">{t("myProperties")}</p>
            <p className="text-2xl font-bold text-secondary">{properties.length}</p>
          </div>
          <div className="border rounded-lg border-border p-4">
            <p className="text-muted text-sm mb-1">{t("activeBookings")}</p>
            <p className="text-2xl font-bold text-secondary">12</p>
          </div>
          <div className="border rounded-lg border-border p-4">
            <p className="text-muted text-sm mb-1">{t("totalRevenue")}</p>
            <p className="text-2xl font-bold text-secondary">150,000 ETB</p>
          </div>
          <div className="border rounded-lg border-border p-4">
            <p className="text-muted text-sm mb-1">{t("pendingTasks")}</p>
            <p className="text-2xl font-bold text-secondary">3</p>
          </div>
        </div>

        <div className="border rounded-lg border-border p-6 mb-8">
          <h2 className="text-secondary font-medium mb-4">
            {t("recentActivity")}
          </h2>
          <div className="space-y-4">
            {notifications.map((notif) => (
              <div key={notif.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3v18h18" />
                    <path d="M3 9h18" />
                    <path d="M12 15h6" />
                    <path d="M12 6h6" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-secondary text-sm line-clamp-1">{notif.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            className="border rounded-lg border-border p-4 hover:bg-primary/5 transition-colors cursor-pointer"
            onClick={() => window.location.href = "/properties"}
          >
            <svg className="w-5 h-5 mb-2 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" />
              <path d="M3 9h18" />
              <path d="M12 15h6" />
              <path d="M12 6h6" />
            </svg>
            <span className="block text-sm text-secondary">{t("viewProperties")}</span>
          </button>
          <button
            className="border rounded-lg border-border p-4 hover:bg-primary/5 transition-colors cursor-pointer"
            onClick={() => window.location.href = "/search"}
          >
            <svg className="w-5 h-5 mb-2 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" />
              <path d="M3 9h18" />
              <path d="M12 15h6" />
              <path d="M12 6h6" />
            </svg>
            <span className="block text-sm text-secondary">{t("searchProperties")}</span>
          </button>
          <button
            className="border rounded-lg border-border p-4 hover:bg-primary/5 transition-colors cursor-pointer"
            onClick={() => window.location.href = "/agents"}
          >
            <svg className="w-5 h-5 mb-2 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" />
              <path d="M3 9h18" />
              <path d="M12 15h6" />
              <path d="M12 6h6" />
            </svg>
            <span className="block text-sm text-secondary">{t("viewAgents")}</span>
          </button>
          <button
            className="border rounded-lg border-border p-4 hover:bg-primary/5 transition-colors cursor-pointer"
            onClick={() => window.location.href = "/contracts"}
          >
            <svg className="w-5 h-5 mb-2 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" />
              <path d="M3 9h18" />
              <path d="M12 15h6" />
              <path d="M12 6h6" />
            </svg>
            <span className="block text-sm text-secondary">{t("viewContracts")}</span>
          </button>
        </div>
      </div>
    </main>
  )
}