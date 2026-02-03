"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, ArrowRight } from "lucide-react"

const makes = [
  "All Makes", "Audi", "BMW", "Chevrolet", "Ford", "Honda", "Hyundai", 
  "Isuzu", "Kia", "Mazda", "Mercedes-Benz", "Nissan", "Toyota", "Volkswagen"
]

const priceRanges = [
  { label: "Any Price", value: "any" },
  { label: "Under R100,000", value: "0-100000" },
  { label: "R100,000 - R200,000", value: "100000-200000" },
  { label: "R200,000 - R400,000", value: "200000-400000" },
  { label: "R400,000 - R600,000", value: "400000-600000" },
  { label: "R600,000 - R1,000,000", value: "600000-1000000" },
  { label: "Over R1,000,000", value: "1000000+" },
]

const years = ["Any Year", "2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018"]

export function HeroSection() {
  const [searchType, setSearchType] = useState<"quick" | "advanced">("quick")

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-car.jpg"
          alt="Luxury car"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="text-primary-foreground">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Find Your Perfect
              <span className="block text-secondary">Drive Today</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl opacity-90 max-w-lg leading-relaxed">
              Browse over 10,000 quality new and pre-owned vehicles. 
              Best prices, flexible financing, and trusted service.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-secondary font-bold">10K+</span>
                </div>
                <span className="text-sm opacity-90">Vehicles<br/>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-secondary font-bold">500+</span>
                </div>
                <span className="text-sm opacity-90">Happy<br/>Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-secondary font-bold">15+</span>
                </div>
                <span className="text-sm opacity-90">Years<br/>Experience</span>
              </div>
            </div>
          </div>

          {/* Right side - Search Form */}
          <div className="bg-card rounded-xl shadow-2xl p-6 md:p-8">
            <div className="flex gap-2 mb-6">
              <button
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  searchType === "quick"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
                onClick={() => setSearchType("quick")}
              >
                Quick Search
              </button>
              <button
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  searchType === "advanced"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
                onClick={() => setSearchType("advanced")}
              >
                Advanced
              </button>
            </div>

            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="make">Make</Label>
                  <Select>
                    <SelectTrigger id="make">
                      <SelectValue placeholder="Select Make" />
                    </SelectTrigger>
                    <SelectContent>
                      {makes.map((make) => (
                        <SelectItem key={make} value={make.toLowerCase().replace(" ", "-")}>
                          {make}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="model">Model</Label>
                  <Input id="model" placeholder="Any Model" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price Range</Label>
                  <Select>
                    <SelectTrigger id="price">
                      <SelectValue placeholder="Select Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                      {priceRanges.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Select>
                    <SelectTrigger id="year">
                      <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year} value={year.toLowerCase().replace(" ", "-")}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {searchType === "advanced" && (
                <div className="grid md:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <Label htmlFor="transmission">Transmission</Label>
                    <Select>
                      <SelectTrigger id="transmission">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="automatic">Automatic</SelectItem>
                        <SelectItem value="manual">Manual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fuel">Fuel Type</Label>
                    <Select>
                      <SelectTrigger id="fuel">
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="petrol">Petrol</SelectItem>
                        <SelectItem value="diesel">Diesel</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                        <SelectItem value="electric">Electric</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12 text-lg">
                <Search className="mr-2 h-5 w-5" />
                Search 10,234 Cars
              </Button>

              <div className="text-center">
                <button type="button" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                  Or browse all vehicles <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
