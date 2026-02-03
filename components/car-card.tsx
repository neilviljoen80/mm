import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Heart, Gauge, Fuel, Settings2, Calendar } from "lucide-react"

interface CarCardProps {
  car: {
    id: string
    title: string
    make: string
    model: string
    variant: string
    price: number
    monthlyPayment?: number
    year: number
    mileage: number
    transmission: string
    fuelType: string
    image: string
    badge?: "new" | "great-deal" | "fair-deal" | "price-drop"
  }
}

export function CarCard({ car }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat("en-ZA").format(mileage) + " km"
  }

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case "new":
        return "bg-primary text-primary-foreground"
      case "great-deal":
        return "bg-green-600 text-white"
      case "fair-deal":
        return "bg-amber-500 text-white"
      case "price-drop":
        return "bg-secondary text-secondary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getBadgeText = (badge: string) => {
    switch (badge) {
      case "new":
        return "New Listing"
      case "great-deal":
        return "Great Deal"
      case "fair-deal":
        return "Fair Deal"
      case "price-drop":
        return "Price Drop"
      default:
        return badge
    }
  }

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/cars/${car.id}`}>
          <Image
            src={car.image || "/placeholder.svg"}
            alt={car.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        {car.badge && (
          <Badge className={`absolute top-3 left-3 ${getBadgeStyle(car.badge)}`}>
            {getBadgeText(car.badge)}
          </Badge>
        )}
        <button 
          className="absolute top-3 right-3 w-9 h-9 bg-card/90 rounded-full flex items-center justify-center hover:bg-card transition-colors"
          aria-label="Add to wishlist"
        >
          <Heart className="h-5 w-5 text-foreground" />
        </button>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <Link href={`/cars/${car.id}`}>
            <h3 className="font-semibold text-lg text-foreground hover:text-primary transition-colors line-clamp-1">
              {car.year} {car.make} {car.model}
            </h3>
          </Link>
          <p className="text-muted-foreground text-sm line-clamp-1">{car.variant}</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4" />
            <span>{formatMileage(car.mileage)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Settings2 className="h-4 w-4" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="h-4 w-4" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{car.year}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-foreground">{formatPrice(car.price)}</span>
            {car.monthlyPayment && (
              <span className="text-sm text-muted-foreground">
                {formatPrice(car.monthlyPayment)} p/m*
              </span>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 gap-2">
        <Button variant="outline" className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
          Enquire
        </Button>
        <Button className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90">
          View Details
        </Button>
      </CardFooter>
    </Card>
  )
}
