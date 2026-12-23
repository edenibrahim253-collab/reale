"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, House, LayoutDashboard, Plus, Search } from "lucide-react"

const items = [
  { href: "/", label: "Home", icon: House },
  { href: "/search", label: "Explore", icon: Search },
  { href: "/dashboard", label: "List", icon: Plus },
  { href: "/saved", label: "Saved", icon: Heart },
  { href: "/dashboard", label: "Account", icon: LayoutDashboard },
]

export function MobileNavigation() {
  const pathname = usePathname()

  return (
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-[60] border-t border-border/80 bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-8px_30px_-22px_rgba(27,56,46,0.35)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {items.map(({ href, label, icon: Icon }, index) => {
          const active = index === 0
            ? pathname === "/"
            : index === 1
              ? pathname.startsWith("/search")
              : index === 3
                ? pathname.startsWith("/saved")
                : pathname.startsWith("/dashboard")

          return (
            <li key={`${label}-${href}`}>
              <Link
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 flex-col items-center justify-center gap-1 text-[10px] font-semibold ${active ? "text-primary" : "text-muted"}`}
                href={href}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 1.9} />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
