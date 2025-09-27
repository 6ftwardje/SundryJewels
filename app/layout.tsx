import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/contexts/CartContext'

export const metadata: Metadata = {
  title: 'Sundry Jewels - Handgemaakte Epoxy Juwelen',
  description: 'Ontdek onze unieke collectie handgemaakte epoxy juwelen, accessoires en suncatchers. Elke creatie is uniek en met liefde gemaakt.',
  keywords: 'epoxy juwelen, handgemaakte sieraden, suncatchers, accessoires, unieke creaties',
  openGraph: {
    title: 'Sundry Jewels - Handgemaakte Epoxy Juwelen',
    description: 'Ontdek onze unieke collectie handgemaakte epoxy juwelen, accessoires en suncatchers.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-cream-50 text-text-primary">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
