"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { 
  CalendarIcon, 
  ArrowRight, 
  ArrowLeftRight,
  Train, 
  Users, 
  Plus, 
  Trash2, 
  CreditCard,
  CheckCircle2,
  Loader2
} from "lucide-react"
import { 
  stations, 
  calculatePrice, 
  getCategoryFromBirthDate,
  type TripType,
  type TrainType,
  type TravelClass,
  type Passenger,
  type Ticket
} from "@/lib/booking-context"
import { TrainTicket } from "@/components/train-ticket"

function generateTicketNumber() {
  return `G${Date.now().toString().slice(-10)}${Math.floor(Math.random() * 100)}`
}

function generateQRCode(ticket: Partial<Ticket>) {
  return JSON.stringify({
    id: ticket.id,
    ticketNumber: ticket.ticketNumber,
    passenger: ticket.passenger?.lastName,
    route: `${ticket.departure}-${ticket.arrival}`,
    date: ticket.date,
    status: ticket.status,
  })
}

function ReservationContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [generatedTicket, setGeneratedTicket] = useState<Ticket | null>(null)
  
  // Step 1 - Route selection
  const departureParam = searchParams.get("departure")

const [departure, setDeparture] = useState(departureParam ?? "")
  const [arrival, setArrival] = useState(searchParams.get("arrival") || "")
  const [date, setDate] = useState<Date | undefined>(
    searchParams.get("date") ? new Date(searchParams.get("date")!) : undefined
  )
  const [returnDate, setReturnDate] = useState<Date | undefined>()
  const [tripType, setTripType] = useState<TripType>(
    (searchParams.get("tripType") as TripType) || "aller-simple"
  )
  const [trainType, setTrainType] = useState<TrainType>(
    (searchParams.get("trainType") as TrainType) || "Express"
  )
  const [travelClass, setTravelClass] = useState<TravelClass>(
    (searchParams.get("travelClass") as TravelClass) || "Deuxieme"
  )

  // Step 2 - Passengers
  const [passengers, setPassengers] = useState<Passenger[]>([
    {
      id: "1",
      firstName: "",
      lastName: "",
      birthDate: "",
      category: "Standard",
    },
  ])

  // Step 3 - Payment
  const [phoneNumber, setPhoneNumber] = useState("")
  const [email, setEmail] = useState("")

  const principalStations = stations.filter((s) => s.type === "principal")

  const addPassenger = () => {
    setPassengers([
      ...passengers,
      {
        id: Date.now().toString(),
        firstName: "",
        lastName: "",
        birthDate: "",
        category: "Standard",
      },
    ])
  }

  const removePassenger = (id: string) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((p) => p.id !== id))
    }
  }

  const updatePassenger = (id: string, field: keyof Passenger, value: string) => {
    setPassengers(
      passengers.map((p) => {
        if (p.id === id) {
          const updated = { ...p, [field]: value }
          if (field === "birthDate" && value) {
            updated.category = getCategoryFromBirthDate(value)
          }
          return updated
        }
        return p
      })
    )
  }

  const calculateTotalPrice = () => {
    if (!departure || !arrival) return 0
    return passengers.reduce((total, passenger) => {
      const price = calculatePrice(departure, arrival, travelClass, passenger.category)
      return total + price
    }, 0)
  }

  const calculatePriceDetails = () => {
    const ht = calculateTotalPrice()
    const tva = Math.round(ht * 0.18)
    const css = Math.round(ht * 0.01)
    const ttc = ht + tva + css
    return { ht, tva, css, ttc }
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000))
    
    const priceDetails = calculatePriceDetails()
    const ticketNumber = generateTicketNumber()
    const id = `TKT-${Date.now()}`
    
    const newTicket: Ticket = {
      id,
      ticketNumber,
      passenger: passengers[0],
      departure,
      arrival,
      date: date ? format(date, "yyyy-MM-dd") : "",
      departureTime: trainType === "Express" ? "07:30" : "06:00",
      trainNumber: trainType === "Express" ? "412" : "208",
      trainType,
      travelClass,
      carriage: travelClass === "VIP" ? "V.A" : travelClass === "Premiere" ? "1.A" : "2.A",
      seat: Math.floor(Math.random() * 60) + 1,
      priceHT: priceDetails.ht,
      tva: priceDetails.tva,
      css: priceDetails.css,
      priceTTC: priceDetails.ttc,
      franchise: 30,
      status: "valid",
      createdAt: new Date().toISOString(),
      qrCode: "",
    }
    
    newTicket.qrCode = generateQRCode(newTicket)
    
    setGeneratedTicket(newTicket)
    setIsProcessing(false)
    setStep(4)
  }

  const isStep1Valid =
  departure !== "" &&
  arrival !== "" &&
  departure !== arrival &&
  date !== undefined
  const isStep2Valid = passengers.every(
    (p) => p.firstName && p.lastName && p.birthDate
  )
  const isStep3Valid = phoneNumber.length >= 9 && email.includes("@")

  const priceDetails = calculatePriceDetails()

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Progress Steps */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="flex items-center justify-between">
              {[
                { num: 1, label: "Trajet" },
                { num: 2, label: "Voyageurs" },
                { num: 3, label: "Paiement" },
                { num: 4, label: "Billet" },
              ].map((s, i) => (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors",
                        step >= s.num
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {step > s.num ? <CheckCircle2 className="h-5 w-5" /> : s.num}
                    </div>
                    <span className="text-sm mt-2 text-muted-foreground">{s.label}</span>
                  </div>
                  {i < 3 && (
                    <div
                      className={cn(
                        "flex-1 h-1 mx-2",
                        step > s.num ? "bg-primary" : "bg-muted"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Step 1: Route Selection */}
              {step === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Train className="h-5 w-5 text-primary" />
                      Sélectionnez votre trajet
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <RadioGroup
                      value={tripType}
                      onValueChange={(v) => setTripType(v as TripType)}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="aller-simple" id="aller-simple" />
                        <Label htmlFor="aller-simple" className="flex items-center gap-1 cursor-pointer">
                          <ArrowRight className="h-4 w-4" />
                          Aller simple
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="aller-retour" id="aller-retour" />
                        <Label htmlFor="aller-retour" className="flex items-center gap-1 cursor-pointer">
                          <ArrowLeftRight className="h-4 w-4" />
                          Aller-retour
                        </Label>
                      </div>
                    </RadioGroup>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Gare de départ</Label>
                        <Select value={departure} onValueChange={setDeparture}>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez" />
                          </SelectTrigger>
                          <SelectContent>
                            {principalStations.map((station) => (
                              <SelectItem
                                key={station.name}
                                value={station.name}
                                disabled={station.name === arrival}
                              >
                                {station.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Gare d{"'"}arrivée</Label>
                        <Select value={arrival} onValueChange={setArrival}>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez" />
                          </SelectTrigger>
                          <SelectContent>
                            {principalStations.map((station) => (
                              <SelectItem
                                key={station.name}
                                value={station.name}
                                disabled={station.name === departure}
                              >
                                {station.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Date de départ</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP", { locale: fr }) : "Choisir"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              locale={fr}
                              disabled={(d) => d < new Date()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      {tripType === "aller-retour" && (
                        <div className="space-y-2">
                          <Label>Date de retour</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className={cn(
                                  "w-full justify-start text-left font-normal",
                                  !returnDate && "text-muted-foreground"
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {returnDate ? format(returnDate, "PPP", { locale: fr }) : "Choisir"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={returnDate}
                                onSelect={setReturnDate}
                                locale={fr}
                                disabled={(d) => d < (date || new Date())}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Type de train</Label>
                        <Select value={trainType} onValueChange={(v) => setTrainType(v as TrainType)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Express">Express (gares principales)</SelectItem>
                            <SelectItem value="Omnibus">Omnibus (toutes les gares)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Classe de voyage</Label>
                        <Select value={travelClass} onValueChange={(v) => setTravelClass(v as TravelClass)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="VIP">VIP (x2.5)</SelectItem>
                            <SelectItem value="Premiere">1ère Classe (x1.5)</SelectItem>
                            <SelectItem value="Deuxieme">2ème Classe</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button
                      onClick={() => setStep(2)}
                      disabled={!isStep1Valid}
                      className="w-full"
                    >
                      Continuer
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Passengers */}
              {step === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Informations des voyageurs
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {passengers.map((passenger, index) => (
                      <div key={passenger.id} className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">Voyageur {index + 1}</h3>
                          {passengers.length > 1 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removePassenger(passenger.id)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Prénom</Label>
                            <Input
                              value={passenger.firstName}
                              onChange={(e) =>
                                updatePassenger(passenger.id, "firstName", e.target.value)
                              }
                              placeholder="Prénom"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Nom</Label>
                            <Input
                              value={passenger.lastName}
                              onChange={(e) =>
                                updatePassenger(passenger.id, "lastName", e.target.value)
                              }
                              placeholder="Nom de famille"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Date de naissance</Label>
                            <Input
                              type="date"
                              value={passenger.birthDate}
                              onChange={(e) =>
                                updatePassenger(passenger.id, "birthDate", e.target.value)
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Catégorie (automatique)</Label>
                            <div className="h-10 px-3 flex items-center border rounded-md bg-muted">
                              <Badge variant="secondary">{passenger.category}</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    <Button
                      variant="outline"
                      onClick={addPassenger}
                      className="w-full"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Ajouter un voyageur
                    </Button>

                    <div className="flex gap-4">
                      <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                        Retour
                      </Button>
                      <Button
                        onClick={() => setStep(3)}
                        disabled={!isStep2Valid}
                        className="flex-1"
                      >
                        Continuer
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-primary" />
                      Paiement Airtel Money
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 bg-primary/10 rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-sm">AM</span>
                        </div>
                        <div>
                          <p className="font-semibold">Airtel Money</p>
                          <p className="text-sm text-muted-foreground">Paiement mobile sécurisé</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Numéro Airtel Money</Label>
                        <Input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="077 XX XX XX"
                          maxLength={12}
                        />
                        <p className="text-xs text-muted-foreground">
                          Vous recevrez une demande de paiement sur ce numéro
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label>Email (pour recevoir le billet)</Label>
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="votre@email.com"
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Montant H.T.</span>
                        <span>{priceDetails.ht.toLocaleString()} FCFA</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>TVA (18%)</span>
                        <span>{priceDetails.tva.toLocaleString()} FCFA</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>CSS (1%)</span>
                        <span>{priceDetails.css.toLocaleString()} FCFA</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total TTC</span>
                        <span className="text-primary">{priceDetails.ttc.toLocaleString()} FCFA</span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                        Retour
                      </Button>
                      <Button
                        onClick={handlePayment}
                        disabled={!isStep3Valid || isProcessing}
                        className="flex-1"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Traitement...
                          </>
                        ) : (
                          <>
                            Payer {priceDetails.ttc.toLocaleString()} FCFA
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 4: Ticket */}
              {step === 4 && generatedTicket && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Paiement réussi !</h2>
                    <p className="text-muted-foreground mt-2">
                      Votre billet a été généré avec succès
                    </p>
                  </div>
                  
                  <TrainTicket ticket={generatedTicket} />

                  <div className="flex justify-center">
                    <Button
                      variant="outline"
                      onClick={() => router.push("/")}
                      className="mt-4"
                    >
                      Retour à l{"'"}accueil
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Sidebar */}
            {step < 4 && (
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle className="text-lg">Récapitulatif</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {departure && arrival && (
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{departure}</p>
                          <p className="text-sm text-muted-foreground">Départ</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <div className="text-right">
                          <p className="font-medium">{arrival}</p>
                          <p className="text-sm text-muted-foreground">Arrivée</p>
                        </div>
                      </div>
                    )}

                    {date && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Date</span>
                        <span>{format(date, "PPP", { locale: fr })}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Train</span>
                      <Badge variant="secondary">{trainType}</Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Classe</span>
                      <Badge variant="secondary">
                        {travelClass === "VIP" ? "VIP" : travelClass === "Premiere" ? "1ère" : "2ème"}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Voyageurs</span>
                      <span>{passengers.length}</span>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Sous-total H.T.</span>
                        <span>{priceDetails.ht.toLocaleString()} FCFA</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>TVA (18%)</span>
                        <span>{priceDetails.tva.toLocaleString()} FCFA</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>CSS (1%)</span>
                        <span>{priceDetails.css.toLocaleString()} FCFA</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total TTC</span>
                        <span className="text-primary">{priceDetails.ttc.toLocaleString()} FCFA</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

export default function ReservationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    }>
      <ReservationContent />
    </Suspense>
  )
}
