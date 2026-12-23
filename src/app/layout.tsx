import "./globals.css"
import { I18nProvider } from "@/i18n-context"
import { MarketplaceProvider } from "@/context/marketplace-context"
import { MobileNavigation } from "@/components/ui/mobile-navigation"
import { ReactNode } from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "EthioEstate | Find your place in Ethiopia",
  description: "Explore homes, apartments, and local property listings across Ethiopia.",
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" className="amharic">
      <body className="bg-background text-foreground antialiased">
        <I18nProvider>
          <MarketplaceProvider>
            <div className="pb-20 md:pb-0">{children}</div>
            <MobileNavigation />
          </MarketplaceProvider>
        </I18nProvider>
      </body>
    </html>
  )
}