import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, Mail, ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - CTA */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Ready to Find Your
              <span className="text-secondary"> Perfect Car?</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Get in touch with our team of experts. We{"'"}ll help you find the right vehicle 
              at the right price with the right financing options.
            </p>

            <div className="mt-8 space-y-4">
              <a 
                href="tel:+27123456789" 
                className="flex items-center gap-4 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call us now</p>
                  <p className="text-lg font-semibold text-foreground">+27 12 345 6789</p>
                </div>
              </a>

              <a 
                href="mailto:sales@metromotors.co.za" 
                className="flex items-center gap-4 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                  <Mail className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email us</p>
                  <p className="text-lg font-semibold text-foreground">sales@metromotors.co.za</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right side - Newsletter */}
          <div className="bg-primary rounded-2xl p-8 lg:p-10 text-primary-foreground">
            <h3 className="text-2xl lg:text-3xl font-bold">
              Stay Updated
            </h3>
            <p className="mt-3 text-primary-foreground/80">
              Subscribe to receive the latest deals, new arrivals, and exclusive offers directly to your inbox.
            </p>

            <form className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input 
                  type="text" 
                  placeholder="Your Name" 
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                />
              </div>
              <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12">
                Subscribe Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <p className="mt-4 text-sm text-primary-foreground/60">
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
