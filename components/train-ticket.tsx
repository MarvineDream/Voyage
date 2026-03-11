"use client"

import { useRef } from "react"
import { QRCodeSVG } from "qrcode.react"
import { Button } from "@/components/ui/button"
import { Download, Share2, Train } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import type { Ticket } from "@/lib/booking-context"

type TrainTicketProps = {
  ticket: Ticket
}

export function TrainTicket({ ticket }: TrainTicketProps) {
  const ticketRef = useRef<HTMLDivElement>(null)

  const formatDate = (dateStr: string) => {
    return format(new Date(dateStr), "dd/MM/yy", { locale: fr })
  }

  const formatTime = (timeStr: string) => {
    return timeStr
  }

  const handleDownload = async () => {
    if (!ticketRef.current) return
    
    const html2canvas = (await import("html2canvas")).default
    const canvas = await html2canvas(ticketRef.current, {
      backgroundColor: "#ffffff",
      scale: 2,
    })
    
    const link = document.createElement("a")
    link.download = `billet-setrag-${ticket.ticketNumber}.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mon billet SETRAG",
          text: `Billet de train ${ticket.departure} - ${ticket.arrival} le ${formatDate(ticket.date)}`,
          url: window.location.href,
        })
      } catch {
        console.log("Partage annulé")
      }
    }
  }

  const classLabel = ticket.travelClass === "VIP" 
    ? "VIP" 
    : ticket.travelClass === "Premiere" 
      ? "1ère" 
      : "2ème"

  return (
    <div className="space-y-4">
      <div
        ref={ticketRef}
        className="bg-white rounded-lg overflow-hidden shadow-lg max-w-2xl mx-auto"
        style={{ fontFamily: "Arial, sans-serif" }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-4 flex items-center justify-between border-b">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Train className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">SETRAG</h2>
              <p className="text-[10px] text-slate-600">Société d{"'"}Exploitation du Transgabonais</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-700">{ticket.trainType === "Express" ? "FC100" : "OM200"}</p>
            <div className="text-xs text-slate-600 space-y-0.5">
              <p>DATE D{"'"}ÉMISSION: {formatDate(ticket.createdAt)}</p>
              <p>VALABLE JUSQU{"'"}AU: {formatDate(ticket.date)}</p>
              <p className="font-semibold">DÉPART: {formatDate(ticket.date)} À {formatTime(ticket.departureTime)}</p>
            </div>
          </div>
        </div>

        {/* Route */}
        <div className="bg-slate-50 px-4 py-3 border-b">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-600">De</span>
            <span className="text-base font-bold text-slate-800">{ticket.departure}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-600">À</span>
            <span className="text-base font-bold text-slate-800">{ticket.arrival}</span>
          </div>
        </div>

        {/* Client Info */}
        <div className="px-4 py-3 border-b bg-white">
          <div className="text-xs text-slate-500 mb-1">NOM ET ADRESSE DU CLIENT</div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-800">
                {ticket.passenger.lastName.toUpperCase()} {ticket.passenger.firstName}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-500">N°</span>
              <span className="font-mono font-bold text-slate-800 ml-1">{ticket.ticketNumber}</span>
            </div>
          </div>
        </div>

        {/* Trip Details Table */}
        <div className="border-b">
          <table className="w-full text-xs">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-2 py-2 text-left text-slate-600 font-medium">CATÉGORIE</th>
                <th className="px-2 py-2 text-center text-slate-600 font-medium">TRAIN</th>
                <th className="px-2 py-2 text-center text-slate-600 font-medium">VOY</th>
                <th className="px-2 py-2 text-center text-slate-600 font-medium">REDUCT (%)</th>
                <th className="px-2 py-2 text-center text-slate-600 font-medium">FRANCHISE(kg)</th>
                <th className="px-2 py-2 text-right text-slate-600 font-medium">P.UNIT</th>
                <th className="px-2 py-2 text-right text-slate-600 font-medium">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white">
                <td className="px-2 py-2 font-medium text-slate-800">
                  VOYAGEUR {ticket.passenger.category.toUpperCase()}
                </td>
                <td className="px-2 py-2 text-center text-slate-700">{ticket.trainNumber}</td>
                <td className="px-2 py-2 text-center text-slate-700">{ticket.trainType}</td>
                <td className="px-2 py-2 text-center text-slate-700">1</td>
                <td className="px-2 py-2 text-center text-slate-700">
                  {ticket.passenger.category === "Enfant" ? "50" : ticket.passenger.category === "Etudiant" ? "30" : ticket.passenger.category === "Senior" ? "20" : "0"}
                </td>
                <td className="px-2 py-2 text-center text-slate-700">{ticket.franchise}</td>
                <td className="px-2 py-2 text-right text-slate-700">{ticket.priceHT.toLocaleString()}</td>
                <td className="px-2 py-2 text-right font-bold text-slate-800">{ticket.priceHT.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Lower Section */}
        <div className="flex">
          {/* Left Side - Vendor & Reservation */}
          <div className="flex-1 border-r">
            <div className="px-4 py-2 border-b">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">VENDEUR</span>
                <span className="font-mono text-sm font-bold text-slate-800">WEB</span>
              </div>
            </div>
            <div className="px-4 py-2 border-b">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-xs text-slate-500">RÉSERVATION</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span>Classe <strong>{classLabel}</strong></span>
                  <span>Voiture <strong>{ticket.carriage}</strong></span>
                  <span>Place <strong>{ticket.seat}</strong></span>
                </div>
              </div>
            </div>
            <div className="px-4 py-2 border-b">
              <span className="text-xs text-slate-500">RENSEIGNEMENTS DIVERS</span>
            </div>
            <div className="px-4 py-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">MODE DE PAIEMENT</span>
                <span className="text-sm font-bold text-primary">Airtel Money</span>
              </div>
            </div>
          </div>

          {/* Right Side - Pricing & QR */}
          <div className="w-48">
            <div className="p-2 text-center text-xs text-slate-500 border-b">
              AUTRES PRESTATIONS
            </div>
            <div className="p-2 flex items-center justify-between border-b">
              <span className="text-xs text-slate-500">Voit</span>
              <span className="text-xs text-slate-500">Pl</span>
            </div>
            <div className="p-2 flex items-center justify-between border-b">
              <span className="text-xs text-slate-600">MONTANT H.T.</span>
              <span className="text-sm font-bold text-slate-800">{ticket.priceHT.toLocaleString()}</span>
            </div>
            <div className="p-2 flex items-center justify-between border-b">
              <span className="text-xs text-slate-600">TVA</span>
              <span className="text-sm text-slate-700">{ticket.tva.toLocaleString()}</span>
            </div>
            <div className="p-2 flex items-center justify-between border-b">
              <span className="text-xs text-slate-600">CSS</span>
              <span className="text-sm text-slate-700">{ticket.css.toLocaleString()}</span>
            </div>
            <div className="p-2 flex items-center justify-between bg-slate-100">
              <span className="text-xs font-bold text-slate-700">MONTANT TTC</span>
              <span className="text-sm font-bold text-primary">{ticket.priceTTC.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="bg-slate-50 p-4 flex items-center justify-between border-t">
          <div className="flex items-center gap-4">
            <QRCodeSVG
              value={ticket.qrCode}
              size={80}
              level="H"
              includeMargin={false}
            />
            <div className="text-xs text-slate-500">
              <p>Scannez ce QR Code pour</p>
              <p>la vérification du billet</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Statut</p>
            <p className={`text-sm font-bold ${
              ticket.status === "valid" ? "text-green-600" : 
              ticket.status === "used" ? "text-amber-600" : "text-red-600"
            }`}>
              {ticket.status === "valid" ? "VALIDE" : 
               ticket.status === "used" ? "UTILISÉ" : "ANNULÉ"}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-center max-w-2xl mx-auto">
        <Button onClick={handleDownload} className="flex-1 gap-2">
          <Download className="h-4 w-4" />
          Télécharger
        </Button>
        <Button onClick={handleShare} variant="outline" className="flex-1 gap-2">
          <Share2 className="h-4 w-4" />
          Partager
        </Button>
      </div>
    </div>
  )
}
