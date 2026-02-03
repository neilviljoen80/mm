import { CheckCircle2, BadgeCheck, Clock, ThumbsUp, Banknote, HeadphonesIcon } from "lucide-react"

const features = [
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    description: "Every vehicle undergoes a rigorous 150-point inspection before listing.",
  },
  {
    icon: Banknote,
    title: "Best Prices",
    description: "Competitive pricing with price-match guarantee on comparable vehicles.",
  },
  {
    icon: Clock,
    title: "Quick Process",
    description: "From browsing to driving - streamlined process with same-day delivery options.",
  },
  {
    icon: ThumbsUp,
    title: "Trusted Dealer",
    description: "15+ years of excellence serving South African car buyers with integrity.",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "Dedicated team of automotive experts available 7 days a week.",
  },
  {
    icon: CheckCircle2,
    title: "Warranty Included",
    description: "Comprehensive warranty coverage on all our pre-owned vehicles.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Why Choose Metro Motors?
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            We{"'"}re committed to making your car buying experience exceptional
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 pt-12 border-t border-primary-foreground/20 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl lg:text-5xl font-bold text-secondary">10,000+</div>
            <div className="mt-2 text-primary-foreground/80">Vehicles Sold</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold text-secondary">15+</div>
            <div className="mt-2 text-primary-foreground/80">Years Experience</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold text-secondary">98%</div>
            <div className="mt-2 text-primary-foreground/80">Customer Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl lg:text-5xl font-bold text-secondary">50+</div>
            <div className="mt-2 text-primary-foreground/80">Expert Staff</div>
          </div>
        </div>
      </div>
    </section>
  )
}
