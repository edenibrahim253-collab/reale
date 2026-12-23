"use client"

import { Navbar } from "@/components/ui/navbar"
import { DashboardClient } from "@/components/dashboard/dashboard-client"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <DashboardClient />
    </div>
  )
}
