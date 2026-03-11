import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { RoutesSection } from "@/components/routes-section"
import { Footer } from "@/components/footer"
import { BookingProvider } from "@/lib/booking-context"

export default function HomePage() {
  return (
    <BookingProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <FeaturesSection />
          <RoutesSection />
        </main>
        <Footer />
      </div>
    </BookingProvider>
  )
}
