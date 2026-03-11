"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type Station = {
  name: string
  type: "principal" | "secondary"
}

export type TrainType = "Omnibus" | "Express"
export type TravelClass = "VIP" | "Premiere" | "Deuxieme"
export type TripType = "aller-simple" | "aller-retour"
export type PassengerCategory = "Standard" | "Enfant" | "Etudiant" | "Senior"

export type Passenger = {
  id: string
  firstName: string
  lastName: string
  birthDate: string
  category: PassengerCategory
  idNumber?: string
}

export type BookingData = {
  departure: string
  arrival: string
  date: string
  returnDate?: string
  tripType: TripType
  trainType: TrainType
  travelClass: TravelClass
  passengers: Passenger[]
  totalPrice: number
}

export type Ticket = {
  id: string
  ticketNumber: string
  passenger: Passenger
  departure: string
  arrival: string
  date: string
  departureTime: string
  trainNumber: string
  trainType: TrainType
  travelClass: TravelClass
  carriage: string
  seat: number
  priceHT: number
  tva: number
  css: number
  priceTTC: number
  franchise: number
  status: "valid" | "used" | "cancelled"
  createdAt: string
  qrCode: string
}

type BookingContextType = {
  bookingData: Partial<BookingData>
  setBookingData: (data: Partial<BookingData>) => void
  tickets: Ticket[]
  addTicket: (ticket: Ticket) => void
  currentStep: number
  setCurrentStep: (step: number) => void
  resetBooking: () => void
}

const BookingContext = createContext<BookingContextType | undefined>(undefined)

export const stations: Station[] = [
  { name: "Owendo Virié", type: "principal" },
  { name: "Ntoum", type: "secondary" },
  { name: "Andem", type: "secondary" },
  { name: "M'Bel", type: "secondary" },
  { name: "Ndjolé", type: "principal" },
  { name: "Oyan", type: "secondary" },
  { name: "Abanga", type: "secondary" },
  { name: "Alembé", type: "secondary" },
  { name: "La Lopé", type: "principal" },
  { name: "Otoumbi", type: "secondary" },
  { name: "Bissouma", type: "secondary" },
  { name: "Ayem", type: "secondary" },
  { name: "Booué", type: "principal" },
  { name: "Offoué", type: "secondary" },
  { name: "Lastourville", type: "principal" },
  { name: "Mouyabi", type: "secondary" },
  { name: "Milolé", type: "secondary" },
  { name: "Doumé", type: "secondary" },
  { name: "Moanda", type: "principal" },
  { name: "Lifouta", type: "secondary" },
  { name: "Mboungou-Mbadouma", type: "secondary" },
  { name: "Franceville", type: "principal" },
]

export const basePrices: Record<string, number> = {
  "Owendo Virié-Ndjolé": 100,
  "Owendo Virié-La Lopé": 250,
  "Owendo Virié-Booué": 400,
  "Owendo Virié-Lastourville": 550,
  "Owendo Virié-Moanda": 700,
  "Owendo Virié-Franceville": 900,
  "Ndjolé-La Lopé": 150,
  "Ndjolé-Booué": 300,
  "Ndjolé-Lastourville": 450,
  "Ndjolé-Moanda": 600,
  "Ndjolé-Franceville": 800,
  "La Lopé-Booué": 150,
  "La Lopé-Lastourville": 300,
  "La Lopé-Moanda": 450,
  "La Lopé-Franceville": 650,
  "Booué-Lastourville": 150,
  "Booué-Moanda": 300,
  "Booué-Franceville": 500,
  "Lastourville-Moanda": 150,
  "Lastourville-Franceville": 350,
  "Moanda-Franceville": 200,
}

export const classMultipliers: Record<TravelClass, number> = {
  VIP: 2.5,
  Premiere: 1.5,
  Deuxieme: 1,
}

export const categoryDiscounts: Record<PassengerCategory, number> = {
  Standard: 0,
  Enfant: 0.5,
  Etudiant: 0.3,
  Senior: 0.2,
}

export function calculatePrice(
  departure: string,
  arrival: string,
  travelClass: TravelClass,
  category: PassengerCategory
): number {
  const key = `${departure}-${arrival}`
  const reverseKey = `${arrival}-${departure}`
  let basePrice = basePrices[key] || basePrices[reverseKey] || 500

  const classMultiplier = classMultipliers[travelClass]
  const discount = categoryDiscounts[category]

  return Math.round(basePrice * classMultiplier * (1 - discount))
}

export function getCategoryFromBirthDate(birthDate: string): PassengerCategory {
  const today = new Date()
  const birth = new Date(birthDate)
  const age = Math.floor((today.getTime() - birth.getTime()) / (365.25 * 24 * 60 * 60 * 1000))

  if (age < 16) return "Enfant"
  if (age >= 17 && age <= 23) return "Etudiant"
  if (age > 50) return "Senior"
  return "Standard"
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookingData, setBookingDataState] = useState<Partial<BookingData>>({
    tripType: "aller-simple",
    trainType: "Express",
    travelClass: "Deuxieme",
    passengers: [],
  })
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [currentStep, setCurrentStep] = useState(1)

  const setBookingData = (data: Partial<BookingData>) => {
    setBookingDataState((prev) => ({ ...prev, ...data }))
  }

  const addTicket = (ticket: Ticket) => {
    setTickets((prev) => [...prev, ticket])
  }

  const resetBooking = () => {
    setBookingDataState({
      tripType: "aller-simple",
      trainType: "Express",
      travelClass: "Deuxieme",
      passengers: [],
    })
    setCurrentStep(1)
  }

  return (
    <BookingContext.Provider
      value={{
        bookingData,
        setBookingData,
        tickets,
        addTicket,
        currentStep,
        setCurrentStep,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider")
  }
  return context
}
