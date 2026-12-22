"use client"

import React, { createContext, useCallback, useContext, useEffect, useState } from "react"
import { apiGet, apiSend } from "@/lib/api"
import { formatEtb, formatUsd } from "@/lib/format"

export type Currency = "ETB" | "USD"
export type UserRole = "buyer" | "owner" | "agent" | "developer" | "admin"
export type KycStatus = "none" | "pending" | "verified" | "rejected"

export interface SessionUser {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
  isVerified: boolean
  kycStatus: KycStatus
  agency?: string
  licenseNo?: string
  cartaId?: string
  mfaEnabled?: boolean
  createdAt?: string
}

interface AuthResult {
  ok: boolean
  error?: string
}

interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  phone?: string
  password: string
  role: "buyer" | "owner" | "agent" | "developer"
}

interface MarketplaceContextType {
  currency: Currency
  setCurrency: (c: Currency) => void
  formatPrice: (priceEtb: number, priceUsd: number, suffix?: string) => string
  favorites: string[]
  toggleFavorite: (propertyId: string) => void
  isFavorite: (propertyId: string) => boolean
  user: SessionUser | null
  token: string | null
  authReady: boolean
  login: (email: string, password: string) => Promise<AuthResult>
  register: (payload: RegisterPayload) => Promise<AuthResult>
  logout: () => void
  refreshUser: () => Promise<void>
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined)

function persistFavorites(ids: string[]) {
  try {
    localStorage.setItem("ee_favs", JSON.stringify(ids))
  } catch {
    /* storage unavailable */
  }
}

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("ETB")
  const [favorites, setFavorites] = useState<string[]>([])
  const [user, setUser] = useState<SessionUser | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [authReady, setAuthReady] = useState(false)

  const applyFavorites = useCallback((ids: string[]) => {
    setFavorites(ids)
    persistFavorites(ids)
  }, [])

  const syncServerFavorites = useCallback(
    async (authToken: string) => {
      try {
        const data = await apiGet<{ favorites: string[] }>("/api/favorites", authToken)
        applyFavorites(data.favorites || [])
      } catch {
        /* ignore favorites sync errors */
      }
    },
    [applyFavorites]
  )

  useEffect(() => {
    let cancelled = false
    const bootstrap = async () => {
      try {
        const savedCurrency = localStorage.getItem("ee_currency")
        if (savedCurrency === "ETB" || savedCurrency === "USD") setCurrencyState(savedCurrency)
        const savedFavs = JSON.parse(localStorage.getItem("ee_favs") || "[]")
        if (Array.isArray(savedFavs)) setFavorites(savedFavs)

        const savedToken = localStorage.getItem("ee_token")
        if (savedToken) {
          setToken(savedToken)
          try {
            const data = await apiGet<{ user: SessionUser }>("/api/auth/me", savedToken)
            if (cancelled) return
            setUser(data.user)
            await syncServerFavorites(savedToken)
          } catch {
            try {
              localStorage.removeItem("ee_token")
              localStorage.removeItem("ee_user")
            } catch {
              /* storage unavailable */
            }
            if (!cancelled) {
              setToken(null)
              setUser(null)
            }
          }
        }
      } catch {
        /* storage unavailable */
      } finally {
        if (!cancelled) setAuthReady(true)
      }
    }
    bootstrap()
    return () => {
      cancelled = true
    }
  }, [syncServerFavorites])

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c)
    try {
      localStorage.setItem("ee_currency", c)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const toggleFavorite = useCallback(
    (propertyId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(propertyId)
        const next = exists ? prev.filter((id) => id !== propertyId) : [...prev, propertyId]
        persistFavorites(next)
        if (token) {
          if (exists) {
            apiSend(`/api/favorites?propertyId=${encodeURIComponent(propertyId)}`, "DELETE", undefined, token).catch(
              () => {}
            )
          } else {
            apiSend("/api/favorites", "POST", { propertyId }, token).catch(() => {})
          }
        }
        return next
      })
    },
    [token]
  )

  const isFavorite = useCallback((propertyId: string) => favorites.includes(propertyId), [favorites])

  const formatPrice = useCallback(
    (priceEtb: number, priceUsd: number, suffix: string = "") => {
      if (currency === "USD") return `${formatUsd(priceUsd)}${suffix}`
      return `${formatEtb(priceEtb)}${suffix}`
    },
    [currency]
  )

  const login = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      try {
        const data = await apiSend<{ token: string; user: SessionUser }>("/api/auth/login", "POST", {
          email,
          password,
        })
        setToken(data.token)
        setUser(data.user)
        try {
          localStorage.setItem("ee_token", data.token)
          localStorage.setItem("ee_user", JSON.stringify(data.user))
        } catch {
          /* storage unavailable */
        }
        await syncServerFavorites(data.token)
        return { ok: true }
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : "Could not sign in." }
      }
    },
    [syncServerFavorites]
  )

  const register = useCallback(
    async (payload: RegisterPayload): Promise<AuthResult> => {
      try {
        const data = await apiSend<{ token: string; user: SessionUser }>(
          "/api/auth/register",
          "POST",
          payload
        )
        setToken(data.token)
        setUser(data.user)
        try {
          localStorage.setItem("ee_token", data.token)
          localStorage.setItem("ee_user", JSON.stringify(data.user))
        } catch {
          /* storage unavailable */
        }
        return { ok: true }
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : "Could not create your account." }
      }
    },
    []
  )

  const logout = useCallback(() => {
    if (token) {
      apiSend("/api/auth/logout", "POST", undefined, token).catch(() => {})
    }
    setToken(null)
    setUser(null)
    try {
      localStorage.removeItem("ee_token")
      localStorage.removeItem("ee_user")
      localStorage.removeItem("ee_favs")
    } catch {
      /* storage unavailable */
    }
    setFavorites([])
  }, [token])

  const refreshUser = useCallback(async () => {
    if (!token) return
    try {
      const data = await apiGet<{ user: SessionUser }>("/api/auth/me", token)
      setUser(data.user)
    } catch {
      /* keep existing session state */
    }
  }, [token])

  return (
    <MarketplaceContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        favorites,
        toggleFavorite,
        isFavorite,
        user,
        token,
        authReady,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  )
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext)
  if (!context) {
    throw new Error("useMarketplace must be used within a MarketplaceProvider")
  }
  return context
}
