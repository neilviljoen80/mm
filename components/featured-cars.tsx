"use client"

import { useState } from "react"
import Link from "next/link"
import { CarCard } from "@/components/car-card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const featuredCars = [
  {
    id: "1",
    title: "2024 Toyota Hilux",
    make: "Toyota",
    model: "Hilux",
    variant: "2.8 GD-6 Legend Auto 4x4 Double Cab",
    price: 899995,
    monthlyPayment: 15999,
    year: 2024,
    mileage: 12500,
    transmission: "Automatic",
    fuelType: "Diesel",
    image: "/images/car-1.jpg",
    badge: "great-deal" as const,
  },
  {
    id: "2",
    title: "2023 Mercedes-Benz C-Class",
    make: "Mercedes-Benz",
    model: "C-Class",
    variant: "C200 AMG Line Auto",
    price: 785000,
    monthlyPayment: 13950,
    year: 2023,
    mileage: 28000,
    transmission: "Automatic",
    fuelType: "Petrol",
    image: "/images/car-2.jpg",
    badge: "fair-deal" as const,
  },
  {
    id: "3",
    title: "2025 Volkswagen Polo",
    make: "Volkswagen",
    model: "Polo",
    variant: "1.0 TSI Life",
    price: 369900,
    monthlyPayment: 6499,
    year: 2025,
    mileage: 5200,
    transmission: "Manual",
    fuelType: "Petrol",
    image: "/images/car-3.jpg",
    badge: "new" as const,
  },
  {
    id: "4",
    title: "2022 BMW X5",
    make: "BMW",
    model: "X5",
    variant: "xDrive30d M Sport Auto",
    price: 1295000,
    monthlyPayment: 22999,
    year: 2022,
    mileage: 45000,
    transmission: "Automatic",
    fuelType: "Diesel",
    image: "/images/car-4.jpg",
    badge: "price-drop" as const,
  },
  {
    id: "5",
    title: "2024 Ford Ranger",
    make: "Ford",
    model: "Ranger",
    variant: "2.0 BiTurbo Wildtrak 4x4 Auto DC",
    price: 945000,
    monthlyPayment: 16799,
    year: 2024,
    mileage: 18000,
    transmission: "Automatic",
    fuelType: "Diesel",
    image: "/images/car-5.jpg",
    badge: "great-deal" as const,
  },
  {
    id: "6",
    title: "2024 Hyundai Tucson",
    make: "Hyundai",
    model: "Tucson",
    variant: "2.0 Premium Auto",
    price: 595000,
    monthlyPayment: 10575,
    year: 2024,
    mileage: 9800,
    transmission: "Automatic",
    fuelType: "Petrol",
    image: "/images/car-6.jpg",
    badge: "fair-deal" as const,
  },
]

const categories = [
  { id: "all", label: "All Vehicles" },
  { id: "new", label: "New Arrivals" },
  { id: "deals", label: "Best Deals" },
  { id: "suv", label: "SUVs" },
  { id: "bakkie", label: "Bakkies" },
  { id: "sedan", label: "Sedans" },
]

export function FeaturedCars() {
  const [activeCategory, setActiveCategory] = useState("all")

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Featured Vehicles
            </h2>
            <p className="mt-2 text-muted-foreground text-lg">
              Discover our hand-picked selection of quality vehicles
            </p>
          </div>
          <Link href="/cars" className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2">
            View All Cars <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Cars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
            Load More Vehicles
          </Button>
        </div>
      </div>
    </section>
  )
}
