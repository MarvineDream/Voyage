import Link from "next/link"
import { Train, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Train className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold">SETRAG</span>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              Société d{"'"}Exploitation du Transgabonais - Votre partenaire de voyage ferroviaire au Gabon.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="hover:text-primary transition-colors">
                  Réservation
                </Link>
              </li>
              <li>
                <Link href="/mes-billets" className="hover:text-primary transition-colors">
                  Mes Billets
                </Link>
              </li>
              <li>
                <Link href="/historique" className="hover:text-primary transition-colors">
                  Historique
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Gares Principales</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>Owendo Virié</li>
              <li>Ndjolé</li>
              <li>La Lopé</li>
              <li>Booué</li>
              <li>Franceville</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-secondary-foreground/80">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                +241 01 76 00 00
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                contact@setrag.ga
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>Gare d{"'"}Owendo, Libreville, Gabon</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} SETRAG. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
