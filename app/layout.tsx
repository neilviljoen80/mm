import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'Metro Motors | New & Used Cars For Sale',
  description: 'Find your perfect vehicle at Metro Motors. Browse thousands of quality new and used cars, bakkies, and SUVs. Best deals, easy financing, trusted service.',
  keywords: 'cars for sale, used cars, new cars, car dealership, Metro Motors, vehicles, bakkies, SUVs',
  icons: {
    icon: '/images/metro-motors-logo.png',
    apple: '/images/metro-motors-logo.png',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#1e3a5f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
