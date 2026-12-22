import "./globals.css"
import { I18nProvider } from "@/i18n-context"
import { ReactNode } from "react"

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" className="amharic">
      <body className="bg-background text-foreground antialiased">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}