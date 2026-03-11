import { SearchForm } from "@/components/search-form"
import { MapPin, Clock, Shield, CreditCard } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90" />
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="rail-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 10 L20 10" stroke="currentColor" strokeWidth="0.5" fill="none" />
              <path d="M5 8 L5 12" stroke="currentColor" strokeWidth="0.3" fill="none" />
              <path d="M10 8 L10 12" stroke="currentColor" strokeWidth="0.3" fill="none" />
              <path d="M15 8 L15 12" stroke="currentColor" strokeWidth="0.3" fill="none" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#rail-pattern)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-secondary-foreground space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Réservation en ligne disponible 24h/24
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Voyagez à travers le{" "}
              <span className="text-primary">Gabon</span>{" "}
              en train
            </h1>
            
            <p className="text-lg text-secondary-foreground/80 max-w-xl leading-relaxed">
              Réservez vos billets de train SETRAG en quelques clics. 
              D{"'"}Owendo à Franceville, découvrez le Gabon autrement 
              avec notre service ferroviaire moderne et sécurisé.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">22 gares</p>
                  <p className="text-sm text-secondary-foreground/70">sur le réseau</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Express</p>
                  <p className="text-sm text-secondary-foreground/70">& Omnibus</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Airtel Money</p>
                  <p className="text-sm text-secondary-foreground/70">Paiement sécurisé</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">QR Code</p>
                  <p className="text-sm text-secondary-foreground/70">Billet sécurisé</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <SearchForm />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
