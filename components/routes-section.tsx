"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Train } from "lucide-react"
import Link from "next/link"

const popularRoutes = [
  { from: "Owendo Virié", to: "Franceville", price: 900, duration: "12h" },
  { from: "Owendo Virié", to: "La Lopé", price: 250, duration: "4h" },
  { from: "Owendo Virié", to: "Booué", price: 400, duration: "6h" },
  { from: "La Lopé", to: "Franceville", price: 650, duration: "8h" },
  { from: "Ndjolé", to: "Lastourville", price: 450, duration: "5h" },
  { from: "Booué", to: "Franceville", price: 500, duration: "6h" },
]

export function RoutesSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trajets populaires
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Découvrez nos itinéraires les plus empruntés à travers le réseau ferroviaire gabonais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularRoutes.map((route, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-border/50">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Train className="h-4 w-4 text-primary" />
                    <Badge variant="secondary" className="text-xs">
                      {route.duration}
                    </Badge>
                  </div>
                  <span className="text-xl font-bold text-primary">{route.price} FCFA</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{route.from}</p>
                    <p className="text-sm text-muted-foreground">Départ</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1 text-right">
                    <p className="font-semibold text-foreground">{route.to}</p>
                    <p className="text-sm text-muted-foreground">Arrivée</p>
                  </div>
                </div>

                <Link 
                  href={`/reservation?departure=${encodeURIComponent(route.from)}&arrival=${encodeURIComponent(route.to)}`}
                  className="block mt-4"
                >
                  <Button variant="outline" className="w-full group">
                    Réserver ce trajet
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/reservation">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Voir tous les trajets
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
