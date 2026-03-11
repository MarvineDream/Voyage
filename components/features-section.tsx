import { Card, CardContent } from "@/components/ui/card"
import { Ticket, CreditCard, QrCode, RefreshCw, Smartphone, Clock } from "lucide-react"

const features = [
  {
    icon: Ticket,
    title: "Réservation simple",
    description: "Réservez vos billets en quelques clics depuis votre ordinateur ou smartphone.",
  },
  {
    icon: CreditCard,
    title: "Paiement Airtel Money",
    description: "Payez facilement et en toute sécurité avec votre compte Airtel Money.",
  },
  {
    icon: QrCode,
    title: "Billet numérique",
    description: "Recevez votre billet avec QR Code par email, WhatsApp ou téléchargement.",
  },
  {
    icon: RefreshCw,
    title: "Modification flexible",
    description: "Modifiez la date, le type de train ou la classe de votre billet facilement.",
  },
  {
    icon: Smartphone,
    title: "Contrôle rapide",
    description: "Les agents scannent votre QR Code pour une vérification instantanée.",
  },
  {
    icon: Clock,
    title: "Disponible 24h/24",
    description: "Réservez vos billets à tout moment, où que vous soyez au Gabon.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pourquoi choisir SETRAG ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Une expérience de voyage moderne et simplifiée pour tous vos déplacements au Gabon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border/50 hover:border-primary/50 transition-colors group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
