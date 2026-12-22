"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Home, Map, Search, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTranslation } from "@/i18n-context"

const items = [
  { href: "/", key: "navHome", icon: Home },
  { href: "/search", key: "navSearch", icon: Search },
  { href: "/map", key: "navMap", icon: Map },
  { href: "/favorites", key: "navSaved", icon: Heart },
  { href: "/dashboard", key: "navAccount", icon: User },
]

export function MobileNav() {
  const { t } = useTranslation()
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary mobile navigation"
    >
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition-colors",
                active ? "text-primary" : "text-slate-500 hover:text-secondary"
              )}
            >
              {active && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />}
              <Icon
                className={cn("h-5 w-5", active && item.key === "navSaved" && "fill-current")}
                strokeWidth={active ? 2.4 : 1.8}
              />
              {t(item.key)}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
