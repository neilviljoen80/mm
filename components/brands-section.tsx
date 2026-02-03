import Link from "next/link"

const brands = [
  { name: "Toyota", count: 1245 },
  { name: "Volkswagen", count: 892 },
  { name: "Ford", count: 756 },
  { name: "BMW", count: 623 },
  { name: "Mercedes-Benz", count: 589 },
  { name: "Hyundai", count: 534 },
  { name: "Audi", count: 478 },
  { name: "Kia", count: 445 },
  { name: "Nissan", count: 412 },
  { name: "Honda", count: 389 },
  { name: "Mazda", count: 356 },
  { name: "Isuzu", count: 298 },
]

export function BrandsSection() {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Shop by Brand
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Find vehicles from all major manufacturers
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={`/cars?make=${brand.name.toLowerCase().replace(" ", "-")}`}
              className="group p-4 bg-card rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"
            >
              <div className="text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors mb-2">
                {brand.name.charAt(0)}
              </div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {brand.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {brand.count} vehicles
              </p>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="mt-8 text-center">
          <Link
            href="/brands"
            className="text-primary hover:text-primary/80 font-medium"
          >
            View All Brands
          </Link>
        </div>
      </div>
    </section>
  )
}
