import { Car, CreditCard, Shield, FileCheck, Wrench, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Car,
    title: "Buy a Car",
    description: "Browse thousands of quality vehicles with verified history and competitive pricing.",
  },
  {
    icon: CreditCard,
    title: "Sell Your Car",
    description: "Get the best price for your vehicle. Quick, safe, and hassle-free selling process.",
  },
  {
    icon: Shield,
    title: "Vehicle Finance",
    description: "Flexible financing options with competitive rates. Get pre-approved in minutes.",
  },
  {
    icon: FileCheck,
    title: "Trade-In",
    description: "Trade in your current vehicle and get instant value towards your new purchase.",
  },
  {
    icon: Wrench,
    title: "Service & Parts",
    description: "Full service center with certified technicians and genuine parts.",
  },
  {
    icon: Users,
    title: "Fleet Sales",
    description: "Special corporate and fleet deals with volume discounts and dedicated support.",
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Our Services
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need for your automotive journey, all in one place
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group hover:shadow-lg transition-all duration-300 border-transparent hover:border-primary/20 cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
