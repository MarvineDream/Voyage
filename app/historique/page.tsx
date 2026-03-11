"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  History, 
  Search, 
  Filter, 
  Train, 
  ArrowRight,
  Calendar,
  Download,
  Eye
} from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { TrainTicket } from "@/components/train-ticket"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Ticket } from "@/lib/booking-context"

// Sample history data
const historyData: Ticket[] = [
  {
    id: "TKT-001",
    ticketNumber: "G2118851056",
    passenger: { id: "1", firstName: "Jean", lastName: "Mboumba", birthDate: "1985-03-15", category: "Standard" },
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
    qrCode: JSON.stringify({ id: "TKT-001" }),
  },
  {
    id: "TKT-002",
    ticketNumber: "G2118850099",
    passenger: { id: "1", firstName: "Jean", lastName: "Mboumba", birthDate: "1985-03-15", category: "Standard" },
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
    qrCode: JSON.stringify({ id: "TKT-002" }),
  },
  {
    id: "TKT-003",
    ticketNumber: "G2118849055",
    passenger: { id: "1", firstName: "Jean", lastName: "Mboumba", birthDate: "1985-03-15", category: "Standard" },
    departure: "La Lopé",
    arrival: "Booué",
    date: "2026-01-20",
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
    status: "used",
    createdAt: "2026-01-15T14:20:00Z",
    qrCode: JSON.stringify({ id: "TKT-003" }),
  },
  {
    id: "TKT-004",
    ticketNumber: "G2118848033",
    passenger: { id: "1", firstName: "Jean", lastName: "Mboumba", birthDate: "1985-03-15", category: "Standard" },
    departure: "Booué",
    arrival: "Franceville",
    date: "2025-12-22",
    departureTime: "07:30",
    trainNumber: "412",
    trainType: "Express",
    travelClass: "Premiere",
    carriage: "1.A",
    seat: 12,
    priceHT: 750,
    tva: 135,
    css: 8,
    priceTTC: 893,
    franchise: 30,
    status: "cancelled",
    createdAt: "2025-12-18T11:45:00Z",
    qrCode: JSON.stringify({ id: "TKT-004" }),
  },
]

export default function HistoriquePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null)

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

  const filteredData = historyData.filter(ticket => {
    const matchesSearch = 
      ticket.ticketNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.departure.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.arrival.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const totalSpent = historyData
    .filter(t => t.status !== "cancelled")
    .reduce((sum, t) => sum + t.priceTTC, 0)

  const totalTrips = historyData.filter(t => t.status === "used").length

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Historique</h1>
            <p className="text-muted-foreground">
              Consultez l{"'"}historique de tous vos voyages SETRAG
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Train className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Voyages effectués</p>
                    <p className="text-2xl font-bold text-foreground">{totalTrips}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <History className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total réservations</p>
                    <p className="text-2xl font-bold text-foreground">{historyData.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">FCFA</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total dépensé</p>
                    <p className="text-2xl font-bold text-foreground">{totalSpent.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher par numéro, gare..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filtrer par statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="valid">Valide</SelectItem>
                    <SelectItem value="used">Utilisé</SelectItem>
                    <SelectItem value="cancelled">Annulé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* History Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Historique des réservations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>N° Billet</TableHead>
                      <TableHead>Trajet</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Train</TableHead>
                      <TableHead>Classe</TableHead>
                      <TableHead>Prix</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          Aucun résultat trouvé
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredData.map((ticket) => (
                        <TableRow key={ticket.id}>
                          <TableCell className="font-mono text-sm">
                            {ticket.ticketNumber}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <span className="font-medium">{ticket.departure}</span>
                              <ArrowRight className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">{ticket.arrival}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1 text-sm">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(ticket.date), "dd/MM/yy", { locale: fr })}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{ticket.trainType}</Badge>
                          </TableCell>
                          <TableCell>
                            {ticket.travelClass === "VIP" ? "VIP" : 
                             ticket.travelClass === "Premiere" ? "1ère" : "2ème"}
                          </TableCell>
                          <TableCell className="font-semibold">
                            {ticket.priceTTC.toLocaleString()} FCFA
                          </TableCell>
                          <TableCell>
                            <Badge className={statusColors[ticket.status]}>
                              {statusLabels[ticket.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setSelectedTicket(ticket)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* View Ticket Dialog */}
      <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Détails du billet</DialogTitle>
          </DialogHeader>
          {selectedTicket && <TrainTicket ticket={selectedTicket} />}
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  )
}
