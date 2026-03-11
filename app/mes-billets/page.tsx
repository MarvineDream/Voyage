"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import QRCode from "react-qr-code"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog"
import { 
  Ticket, 
  Calendar, 
  Train, 
  ArrowRight, 
  QrCode,
  XCircle,
  Edit,
  AlertTriangle,
  CheckCircle2
} from "lucide-react"
import { TrainTicket } from "@/components/train-ticket"
import type { Ticket as TicketType } from "@/lib/booking-context"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

// Sample tickets for demo
const sampleTickets: TicketType[] = [
  {
    id: "TKT-001",
    ticketNumber: "G2118851056",
    passenger: {
      id: "1",
      firstName: "Jean",
      lastName: "Mboumba",
      birthDate: "1985-03-15",
      category: "Standard",
    },
    departure: "Owendo Virié",
    arrival: "Franceville",
    date: "2026-03-15",
    departureTime: "07:30",
    trainNumber: "412",
    trainType: "Express",
    travelClass: "Premiere",
    carriage: "1.A",
    seat: 23,
    priceHT: 1350,
    tva: 243,
    css: 14,
    priceTTC: 1607,
    franchise: 30,
    status: "valid",
    createdAt: "2026-03-07T10:30:00Z",
    qrCode: JSON.stringify({ id: "TKT-001", ticketNumber: "G2118851056" }),
  },
  {
    id: "TKT-002",
    ticketNumber: "G2118851057",
    passenger: {
      id: "1",
      firstName: "Jean",
      lastName: "Mboumba",
      birthDate: "1985-03-15",
      category: "Standard",
    },
    departure: "La Lopé",
    arrival: "Booué",
    date: "2026-03-20",
    departureTime: "06:00",
    trainNumber: "208",
    trainType: "Omnibus",
    travelClass: "Deuxieme",
    carriage: "2.A",
    seat: 45,
    priceHT: 150,
    tva: 27,
    css: 2,
    priceTTC: 179,
    franchise: 30,
    status: "valid",
    createdAt: "2026-03-05T14:20:00Z",
    qrCode: JSON.stringify({ id: "TKT-002", ticketNumber: "G2118851057" }),
  },
]

const pastTickets: TicketType[] = [
  {
    id: "TKT-003",
    ticketNumber: "G2118850099",
    passenger: {
      id: "1",
      firstName: "Jean",
      lastName: "Mboumba",
      birthDate: "1985-03-15",
      category: "Standard",
    },
    departure: "Owendo Virié",
    arrival: "La Lopé",
    date: "2026-02-10",
    departureTime: "07:30",
    trainNumber: "412",
    trainType: "Express",
    travelClass: "VIP",
    carriage: "V.A",
    seat: 8,
    priceHT: 625,
    tva: 113,
    css: 6,
    priceTTC: 744,
    franchise: 30,
    status: "used",
    createdAt: "2026-02-05T09:15:00Z",
    qrCode: JSON.stringify({
  id: "TKT-001",
  ticketNumber: "G2118851056",
  passenger: "Jean Mboumba",
  route: "Owendo Virié - Franceville",
  date: "2026-03-15",
}),
  },
]

function TicketCard({ ticket, onView, onCancel, onModify }: { 
  ticket: TicketType
  onView: () => void
  onCancel?: () => void
  onModify?: () => void
}) {
  const statusColors = {
    valid: "bg-green-100 text-green-700",
    used: "bg-amber-100 text-amber-700",
    cancelled: "bg-red-100 text-red-700",
  }

  const statusLabels = {
    valid: "Valide",
    used: "Utilisé",
    cancelled: "Annulé",
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Train className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">{ticket.trainType}</p>
              <p className="text-sm text-muted-foreground">Train {ticket.trainNumber}</p>
            </div>
          </div>
          <Badge className={statusColors[ticket.status]}>
            {statusLabels[ticket.status]}
          </Badge>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1">
            <p className="font-medium text-foreground">{ticket.departure}</p>
            <p className="text-sm text-muted-foreground">{ticket.departureTime}</p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground" />
          <div className="flex-1 text-right">
            <p className="font-medium text-foreground">{ticket.arrival}</p>
            <p className="text-sm text-muted-foreground">
              {ticket.travelClass === "VIP" ? "VIP" : ticket.travelClass === "Premiere" ? "1ère" : "2ème"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {format(new Date(ticket.date), "dd MMM yyyy", { locale: fr })}
          </div>
          <div className="flex items-center gap-1">
            <Ticket className="h-4 w-4" />
            {ticket.ticketNumber}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <span className="font-bold text-lg text-primary">
            {ticket.priceTTC.toLocaleString()} FCFA
          </span>
          <div className="flex gap-2">
            {ticket.status === "valid" && onModify && (
              <Button variant="outline" size="sm" onClick={onModify}>
                <Edit className="h-4 w-4 mr-1" />
                Modifier
              </Button>
            )}
            {ticket.status === "valid" && onCancel && (
              <Button variant="outline" size="sm" onClick={onCancel} className="text-destructive">
                <XCircle className="h-4 w-4 mr-1" />
                Annuler
              </Button>
            )}
            <Button size="sm" onClick={onView}>
              <QrCode className="h-4 w-4 mr-1" />
              Voir
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function MesBilletsPage() {
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null)
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [ticketToCancel, setTicketToCancel] = useState<TicketType | null>(null)
  const [tickets, setTickets] = useState(sampleTickets)

  const handleCancel = (ticket: TicketType) => {
    setTicketToCancel(ticket)
    setShowCancelDialog(true)
  }

  const confirmCancel = () => {
    if (ticketToCancel) {
      setTickets(tickets.map(t => 
        t.id === ticketToCancel.id 
          ? { ...t, status: "cancelled" as const }
          : t
      ))
      setShowCancelDialog(false)
      setTicketToCancel(null)
    }
  }

  const activeTickets = tickets.filter(t => t.status === "valid")
  const cancelledTickets = tickets.filter(t => t.status === "cancelled")

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Mes Billets</h1>
            <p className="text-muted-foreground">
              Gérez vos billets de train SETRAG
            </p>
          </div>

          <Tabs defaultValue="active" className="space-y-6">
            <TabsList>
              <TabsTrigger value="active" className="gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Actifs ({activeTickets.length})
              </TabsTrigger>
              <TabsTrigger value="past" className="gap-2">
                <Ticket className="h-4 w-4" />
                Passés ({pastTickets.length})
              </TabsTrigger>
              <TabsTrigger value="cancelled" className="gap-2">
                <XCircle className="h-4 w-4" />
                Annulés ({cancelledTickets.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active">
              {activeTickets.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Aucun billet actif</h3>
                    <p className="text-muted-foreground mb-4">
                      Vous n{"'"}avez pas de billet de train à venir
                    </p>
                    <Button asChild>
                      <a href="/reservation">Réserver un billet</a>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {activeTickets.map((ticket) => (
                    <TicketCard
                      key={ticket.id}
                      ticket={ticket}
                      onView={() => setSelectedTicket(ticket)}
                      onCancel={() => handleCancel(ticket)}
                      onModify={() => alert("Modification - À implémenter")}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="past">
              {pastTickets.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Aucun voyage passé</h3>
                    <p className="text-muted-foreground">
                      Vos voyages précédents apparaîtront ici
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {pastTickets.map((ticket) => (
                    <TicketCard
                      key={ticket.id}
                      ticket={ticket}
                      onView={() => setSelectedTicket(ticket)}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="cancelled">
              {cancelledTickets.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <XCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Aucun billet annulé</h3>
                    <p className="text-muted-foreground">
                      Vos billets annulés apparaîtront ici
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {cancelledTickets.map((ticket) => (
                    <TicketCard
                      key={ticket.id}
                      ticket={ticket}
                      onView={() => setSelectedTicket(ticket)}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* View Ticket Dialog */}
      <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Votre billet de train</DialogTitle>
          </DialogHeader>
          {selectedTicket && (
  <div className="space-y-6">
    <TrainTicket ticket={selectedTicket} />

    <div className="flex flex-col items-center gap-2 p-4 border rounded-lg">
      <QRCode value={selectedTicket.qrCode} size={120} />
      <p className="text-sm text-muted-foreground">
        Scanner pour vérifier le billet
      </p>
    </div>
  </div>
)}
        </DialogContent>
      </Dialog>

      {/* Cancel Confirmation Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Confirmer l{"'"}annulation
            </DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir annuler ce billet ? Une pénalité de 15% sera appliquée et le remboursement sera effectué via Airtel Money.
            </DialogDescription>
          </DialogHeader>
          {ticketToCancel && (
            <div className="p-4 bg-muted rounded-lg space-y-2 text-sm">
              <p><strong>Trajet :</strong> {ticketToCancel.departure} → {ticketToCancel.arrival}</p>
              <p><strong>Date :</strong> {format(new Date(ticketToCancel.date), "dd MMMM yyyy", { locale: fr })}</p>
              <p><strong>Prix payé :</strong> {ticketToCancel.priceTTC.toLocaleString()} FCFA</p>
              <p><strong>Pénalité (15%) :</strong> {Math.round(ticketToCancel.priceTTC * 0.15).toLocaleString()} FCFA</p>
              <p className="text-primary font-semibold">
                <strong>Remboursement :</strong> {Math.round(ticketToCancel.priceTTC * 0.85).toLocaleString()} FCFA
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
              Annuler
            </Button>
            <Button variant="destructive" onClick={confirmCancel}>
              Confirmer l{"'"}annulation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  )
}
