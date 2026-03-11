"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { CalendarIcon, ArrowRight, ArrowLeftRight, Train, Users } from "lucide-react"
import { stations, type TripType, type TrainType, type TravelClass } from "@/lib/booking-context"

export function SearchForm() {
  const router = useRouter()
  const [departure, setDeparture] = useState("")
  const [arrival, setArrival] = useState("")
  const [date, setDate] = useState<Date>()
  const [returnDate, setReturnDate] = useState<Date>()
  const [tripType, setTripType] = useState<TripType>("aller-simple")
  const [trainType, setTrainType] = useState<TrainType>("Express")
  const [travelClass, setTravelClass] = useState<TravelClass>("Deuxieme")
  const [passengers, setPassengers] = useState(1)

  const handleSearch = () => {
    const params = new URLSearchParams({
      departure,
      arrival,
      date: date ? format(date, "yyyy-MM-dd") : "",
      tripType,
      trainType,
      travelClass,
      passengers: passengers.toString(),
    })
    if (tripType === "aller-retour" && returnDate) {
      params.set("returnDate", format(returnDate, "yyyy-MM-dd"))
    }
    router.push(`/reservation?${params.toString()}`)
  }

  const principalStations = stations.filter((s) => s.type === "principal")

  return (
    <div className="bg-card rounded-2xl shadow-xl p-6 md:p-8 border border-border">
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Train className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Réservez votre billet</h2>
        </div>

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="departure">Gare de départ</Label>
            <Select value={departure} onValueChange={setDeparture}>
              <SelectTrigger id="departure" className="bg-input">
                <SelectValue placeholder="Sélectionnez une gare" />
              </SelectTrigger>
              <SelectContent>
                {principalStations.map((station) => (
                  <SelectItem key={station.name} value={station.name} disabled={station.name === arrival}>
                    {station.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="arrival">Gare d{"'"}arrivée</Label>
            <Select value={arrival} onValueChange={setArrival}>
              <SelectTrigger id="arrival" className="bg-input">
                <SelectValue placeholder="Sélectionnez une gare" />
              </SelectTrigger>
              <SelectContent>
                {principalStations.map((station) => (
                  <SelectItem key={station.name} value={station.name} disabled={station.name === departure}>
                    {station.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Date de départ</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal bg-input",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP", { locale: fr }) : "Choisir une date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  locale={fr}
                  disabled={(date) => date < new Date()}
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
                      "w-full justify-start text-left font-normal bg-input",
                      !returnDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {returnDate ? format(returnDate, "PPP", { locale: fr }) : "Choisir une date"}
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="trainType">Type de train</Label>
            <Select value={trainType} onValueChange={(v) => setTrainType(v as TrainType)}>
              <SelectTrigger id="trainType" className="bg-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Express">Express</SelectItem>
                <SelectItem value="Omnibus">Omnibus</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="travelClass">Classe</Label>
            <Select value={travelClass} onValueChange={(v) => setTravelClass(v as TravelClass)}>
              <SelectTrigger id="travelClass" className="bg-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="VIP">VIP</SelectItem>
                <SelectItem value="Premiere">1ère Classe</SelectItem>
                <SelectItem value="Deuxieme">2ème Classe</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="passengers">Voyageurs</Label>
            <Select value={passengers.toString()} onValueChange={(v) => setPassengers(parseInt(v))}>
              <SelectTrigger id="passengers" className="bg-input">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <SelectItem key={n} value={n.toString()}>
                    {n} voyageur{n > 1 ? "s" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={handleSearch}
          disabled={!departure || !arrival || !date}
          className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90"
        >
          Rechercher un train
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
