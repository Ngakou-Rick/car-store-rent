import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CarStore - Location et Vente de Véhicules',
  description: 'Votre plateforme de référence pour la location et l\'achat de véhicules de qualité',
  keywords: ['voiture', 'location', 'vente', 'véhicules', 'automobile'],
  openGraph: {
    title: 'CarStore - Location et Vente de Véhicules',
    description: 'Votre plateforme de référence pour la location et l\'achat de véhicules de qualité',
    type: 'website',
    locale: 'fr_FR',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-white text-gray-900 min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
