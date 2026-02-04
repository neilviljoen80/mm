import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react"

const quickLinks = [
  { label: "Browse Cars", href: "/cars" },
  { label: "Sell Your Car", href: "/sell" },
  { label: "Finance Options", href: "/finance" },
  { label: "Trade-In", href: "/trade-in" },
  { label: "Special Deals", href: "/specials" },
]

const vehicleTypes = [
  { label: "New Cars", href: "/cars?type=new" },
  { label: "Used Cars", href: "/cars?type=used" },
  { label: "SUVs", href: "/cars?body=suv" },
  { label: "Bakkies", href: "/cars?body=bakkie" },
  { label: "Sedans", href: "/cars?body=sedan" },
  { label: "Hatchbacks", href: "/cars?body=hatchback" },
]

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
]

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="bg-white rounded-lg p-3 inline-block mb-6">
              <Image
                src="/images/metro-motors-logo.png"
                alt="Metro Motors"
                width={140}
                height={70}
                className="h-14 w-auto"
              />
            </div>
            <p className="text-sidebar-foreground/80 leading-relaxed mb-6">
              Your trusted partner for quality new and pre-owned vehicles. 
              Serving South African car buyers since 2009.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-sidebar-accent rounded-full flex items-center justify-center hover:bg-sidebar-primary transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-sidebar-accent rounded-full flex items-center justify-center hover:bg-sidebar-primary transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-sidebar-accent rounded-full flex items-center justify-center hover:bg-sidebar-primary transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-sidebar-accent rounded-full flex items-center justify-center hover:bg-sidebar-primary transition-colors" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicle Types */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Vehicle Types</h4>
            <ul className="space-y-3">
              {vehicleTypes.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-sidebar-primary flex-shrink-0 mt-0.5" />
                <span className="text-sidebar-foreground/80">
                  Port Elizabeth,<br />South Africa
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-sidebar-primary flex-shrink-0" />
                <a href="tel:+27638140491" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  +27 63 814 0491
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-sidebar-primary flex-shrink-0" />
                <a href="mailto:mering.kevin@yahoo.com" className="text-sidebar-foreground/80 hover:text-sidebar-primary transition-colors">
                  mering.kevin@yahoo.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-sidebar-primary flex-shrink-0 mt-0.5" />
                <span className="text-sidebar-foreground/80">
                  Mon - Fri: 8am - 6pm<br />
                  Sat: 8am - 4pm<br />
                  Sun: 9am - 2pm
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-sidebar-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sidebar-foreground/60 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Metro Motors. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {companyLinks.map((link) => (
                <Link 
                  key={link.label} 
                  href={link.href} 
                  className="text-sm text-sidebar-foreground/60 hover:text-sidebar-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
