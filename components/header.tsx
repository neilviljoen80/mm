"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, MapPin, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+27638140491" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">+27 63 814 0491</span>
            </a>
            <div className="hidden md:flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Port Elizabeth, South Africa</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sell" className="hover:underline">Sell Your Car</Link>
            <Link href="/finance" className="hover:underline hidden sm:inline">Finance</Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/metro-motors-logo.png"
              alt="Metro Motors"
              width={140}
              height={70}
              className="h-16 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="font-medium text-foreground hover:text-secondary transition-colors">
              Home
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 font-medium text-foreground hover:text-secondary transition-colors">
                Browse Cars <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link href="/cars?type=new">New Cars</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/cars?type=used">Used Cars</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/cars?body=suv">SUVs</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/cars?body=bakkie">Bakkies</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/cars?body=sedan">Sedans</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/specials" className="font-medium text-foreground hover:text-secondary transition-colors">
              Special Deals
            </Link>
            <Link href="/finance" className="font-medium text-foreground hover:text-secondary transition-colors">
              Finance
            </Link>
            <Link href="/about" className="font-medium text-foreground hover:text-secondary transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="font-medium text-foreground hover:text-secondary transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
              List Your Car
            </Button>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Get a Quote
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/cars" className="font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
                Browse Cars
              </Link>
              <Link href="/specials" className="font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
                Special Deals
              </Link>
              <Link href="/finance" className="font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
                Finance
              </Link>
              <Link href="/about" className="font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
                About Us
              </Link>
              <Link href="/contact" className="font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </Link>
              <div className="flex flex-col gap-3 pt-4 border-t border-border">
                <Button variant="outline" className="w-full border-primary text-primary bg-transparent">
                  List Your Car
                </Button>
                <Button className="w-full bg-secondary text-secondary-foreground">
                  Get a Quote
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
