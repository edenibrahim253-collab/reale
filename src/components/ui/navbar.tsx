"use client"

import { useState } from "react"
import { Menu, MenuItem } from "@/components/ui/menu"
import { Search } from "lucide-react"
import { useTranslation } from "@/i18n-context"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useTranslation()

  return (
    <nav className="border-b border-border bg-background/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <svg
              className="w-6 h-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 3v18h18" />
              <path d="M3 9h18" />
              <path d="M12 15h6" />
              <path d="M12 6h6" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-secondary">
            {t("ethioEstate")}
          </h1>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#properties" className="text-muted hover:text-primary transition-colors">
            {t("properties")}
          </a>
          <a href="#search" className="text-muted hover:text-primary transition-colors">
            {t("search")}
          </a>
          <a href="#agents" className="text-muted hover:text-primary transition-colors">
            {t("agents")}
          </a>
          <a href="#dashboard" className="text-muted hover:text-primary transition-colors">
            {t("dashboard")}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <Search className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border pt-6">
          <Menu>
            <MenuItem>
              <a href="#properties" className="block px-6 py-3 text-lg text-secondary hover:text-primary transition-colors">
                {t("properties")}
              </a>
            </MenuItem>
            <MenuItem>
              <a href="#search" className="block px-6 py-3 text-lg text-secondary hover:text-primary transition-colors">
                {t("search")}
              </a>
            </MenuItem>
            <MenuItem>
              <a href="#agents" className="block px-6 py-3 text-lg text-secondary hover:text-primary transition-colors">
                {t("agents")}
              </a>
            </MenuItem>
            <MenuItem>
              <a href="#dashboard" className="block px-6 py-3 text-lg text-secondary hover:text-primary transition-colors">
                {t("dashboard")}
              </a>
            </MenuItem>
          </Menu>
        </div>
      )}
    </nav>
  )
}