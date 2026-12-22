import type { Metadata, Viewport } from "next"
import { ReactNode } from "react"
import { Toaster } from "sonner"
import "./globals.css"
import { I18nProvider } from "@/i18n-context"
import { MarketplaceProvider } from "@/context/marketplace-context"
import { Navbar } from "@/components/ui/navbar"
import { MobileNav } from "@/components/ui/mobile-nav"
import { Footer } from "@/components/ui/footer"

export const metadata: Metadata = {
  title: "EthioEstate — Find a place that feels like Addis",
  description:
    "EthioEstate is Ethiopia's modern property marketplace: verified homes, apartments, land and off-plan projects across Addis Ababa with Carta checks, licensed agents and ETB/USD pricing.",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F766E",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Ethiopic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-ink antialiased">
        <I18nProvider>
          <MarketplaceProvider>
            <Navbar />
            <div className="min-h-[60vh] pb-20 md:pb-0">{children}</div>
            <Footer />
            <MobileNav />
            <Toaster position="top-center" richColors closeButton />
          </MarketplaceProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
