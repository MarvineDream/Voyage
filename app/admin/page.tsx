"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts"
import { 
  LayoutDashboard, 
  Users, 
  Ticket, 
  TrendingUp,
  Train,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  QrCode
} from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

// Chart colors - computed in JS for Recharts
const COLORS = {
  primary: "#d97706",
  secondary: "#1e3a5f",
  accent: "#f59e0b",
  success: "#22c55e",
  warning: "#eab308",
}

// Sample data
const monthlyRevenueData = [
  { month: "Jan", revenue: 2300000, voyageurs: 5200 },
  { month: "Fév", revenue: 2100000, voyageurs: 4800 },
  { month: "Mar", revenue: 2700000, voyageurs: 6000 },
  { month: "Avr", revenue: 2450000, voyageurs: 5500 },
  { month: "Mai", revenue: 2800000, voyageurs: 6200 },
  { month: "Juin", revenue: 3100000, voyageurs: 7000 },
]

const stationData = [
  { name: "Owendo Virié", voyageurs: 12500, revenue: 8500000 },
  { name: "Franceville", voyageurs: 10200, revenue: 7200000 },
  { name: "La Lopé", voyageurs: 6800, revenue: 3400000 },
  { name: "Booué", voyageurs: 5400, revenue: 2700000 },
  { name: "Ndjolé", voyageurs: 4200, revenue: 2100000 },
  { name: "Lastourville", voyageurs: 3800, revenue: 1900000 },
  { name: "Moanda", voyageurs: 2100, revenue: 1050000 },
]

const categoryData = [
  { name: "Standard", value: 45, color: COLORS.secondary },
  { name: "Étudiant", value: 25, color: COLORS.accent },
  { name: "Enfant", value: 18, color: COLORS.success },
  { name: "Sénior", value: 12, color: COLORS.primary },
]

const classData = [
  { name: "2ème Classe", value: 55, color: COLORS.secondary },
  { name: "1ère Classe", value: 30, color: COLORS.primary },
  { name: "VIP", value: 15, color: COLORS.accent },
]

const recentBookings = [
  { id: "G2118851099", passenger: "Marie Obame", route: "Owendo → Franceville", date: "07/03/26", amount: 1607, status: "valid" },
  { id: "G2118851098", passenger: "Paul Nzeng", route: "La Lopé → Booué", date: "07/03/26", amount: 179, status: "valid" },
  { id: "G2118851097", passenger: "Alice Mba", route: "Owendo → La Lopé", date: "06/03/26", amount: 744, status: "used" },
  { id: "G2118851096", passenger: "Jean Moussavou", route: "Booué → Franceville", date: "06/03/26", amount: 595, status: "valid" },
  { id: "G2118851095", passenger: "Claire Ondo", route: "Ndjolé → Lastourville", date: "05/03/26", amount: 536, status: "cancelled" },
]

export default function AdminPage() {
  const [period, setPeriod] = useState("month")

  const stats = [
    {
      title: "Revenus du mois",
      value: "3 100 000 FCFA",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Voyageurs",
      value: "7 000",
      change: "+8.2%",
      trend: "up",
      icon: Users,
    },
    {
      title: "Billets vendus",
      value: "7 234",
      change: "+15.3%",
      trend: "up",
      icon: Ticket,
    },
    {
      title: "Trains en service",
      value: "12",
      change: "0%",
      trend: "neutral",
      icon: Train,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Tableau de bord
              </h1>
              <p className="text-muted-foreground">
                Administration et statistiques SETRAG
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger className="w-40">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Cette semaine</SelectItem>
                  <SelectItem value="month">Ce mois</SelectItem>
                  <SelectItem value="quarter">Ce trimestre</SelectItem>
                  <SelectItem value="year">Cette année</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Exporter
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <stat.icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge 
                      variant="secondary"
                      className={
                        stat.trend === "up" 
                          ? "bg-green-100 text-green-700" 
                          : stat.trend === "down"
                          ? "bg-red-100 text-red-700"
                          : ""
                      }
                    >
                      {stat.trend === "up" && <ArrowUpRight className="h-3 w-3 mr-1" />}
                      {stat.trend === "down" && <ArrowDownRight className="h-3 w-3 mr-1" />}
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                Vue d{"'"}ensemble
              </TabsTrigger>
              <TabsTrigger value="voyageurs" className="gap-2">
                <Users className="h-4 w-4" />
                Voyageurs
              </TabsTrigger>
              <TabsTrigger value="revenus" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                Revenus
              </TabsTrigger>
              <TabsTrigger value="controle" className="gap-2">
                <QrCode className="h-4 w-4" />
                Contrôle
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Revenus mensuels</CardTitle>
                    <CardDescription>Évolution des revenus en FCFA</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={monthlyRevenueData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                          <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(v) => `${v / 1000000}M`} />
                          <Tooltip 
                            formatter={(value: number) => [`${value.toLocaleString()} FCFA`, "Revenus"]}
                            contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
                          />
                          <Bar dataKey="revenue" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Passengers Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Nombre de voyageurs</CardTitle>
                    <CardDescription>Évolution mensuelle</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyRevenueData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                          <YAxis stroke="#6b7280" fontSize={12} />
                          <Tooltip 
                            formatter={(value: number) => [value.toLocaleString(), "Voyageurs"]}
                            contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="voyageurs" 
                            stroke={COLORS.primary} 
                            strokeWidth={3}
                            dot={{ fill: COLORS.primary, strokeWidth: 2 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle>Réservations récentes</CardTitle>
                  <CardDescription>Les dernières réservations effectuées</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>N° Billet</TableHead>
                        <TableHead>Voyageur</TableHead>
                        <TableHead>Trajet</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Montant</TableHead>
                        <TableHead>Statut</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentBookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell className="font-mono text-sm">{booking.id}</TableCell>
                          <TableCell className="font-medium">{booking.passenger}</TableCell>
                          <TableCell>{booking.route}</TableCell>
                          <TableCell>{booking.date}</TableCell>
                          <TableCell className="font-semibold">{booking.amount.toLocaleString()} FCFA</TableCell>
                          <TableCell>
                            <Badge className={
                              booking.status === "valid" ? "bg-green-100 text-green-700" :
                              booking.status === "used" ? "bg-amber-100 text-amber-700" :
                              "bg-red-100 text-red-700"
                            }>
                              {booking.status === "valid" ? "Valide" : 
                               booking.status === "used" ? "Utilisé" : "Annulé"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="voyageurs" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Category Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Répartition par catégorie</CardTitle>
                    <CardDescription>Distribution des voyageurs</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                            label={({ name, value }) => `${name}: ${value}%`}
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value: number) => [`${value}%`, "Pourcentage"]} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Class Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Répartition par classe</CardTitle>
                    <CardDescription>Distribution par type de billet</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={classData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                            label={({ name, value }) => `${name}: ${value}%`}
                          >
                            {classData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value: number) => [`${value}%`, "Pourcentage"]} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Station Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Statistiques par gare</CardTitle>
                  <CardDescription>Nombre de voyageurs et revenus par gare</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Gare</TableHead>
                        <TableHead className="text-right">Voyageurs</TableHead>
                        <TableHead className="text-right">Revenus</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stationData.map((station) => (
                        <TableRow key={station.name}>
                          <TableCell className="font-medium">{station.name}</TableCell>
                          <TableCell className="text-right">{station.voyageurs.toLocaleString()}</TableCell>
                          <TableCell className="text-right font-semibold">{station.revenue.toLocaleString()} FCFA</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="revenus" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">Revenu journalier moyen</p>
                    <p className="text-3xl font-bold text-foreground">103 333 FCFA</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">Revenu mensuel</p>
                    <p className="text-3xl font-bold text-foreground">3 100 000 FCFA</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">Prix moyen par billet</p>
                    <p className="text-3xl font-bold text-foreground">443 FCFA</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Revenus par gare</CardTitle>
                  <CardDescription>Comparaison des revenus entre gares</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stationData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis type="number" stroke="#6b7280" fontSize={12} tickFormatter={(v) => `${v / 1000000}M`} />
                        <YAxis dataKey="name" type="category" stroke="#6b7280" fontSize={12} width={100} />
                        <Tooltip 
                          formatter={(value: number) => [`${value.toLocaleString()} FCFA`, "Revenus"]}
                          contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
                        />
                        <Bar dataKey="revenue" fill={COLORS.primary} radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Monthly Report Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Rapport mensuel</CardTitle>
                  <CardDescription>Statistiques financières par mois</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Mois</TableHead>
                        <TableHead className="text-right">Voyageurs</TableHead>
                        <TableHead className="text-right">Revenus</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {monthlyRevenueData.map((month) => (
                        <TableRow key={month.month}>
                          <TableCell className="font-medium">{month.month} 2026</TableCell>
                          <TableCell className="text-right">{month.voyageurs.toLocaleString()}</TableCell>
                          <TableCell className="text-right font-semibold">{month.revenue.toLocaleString()} FCFA</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="controle" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Application de contrôle</CardTitle>
                  <CardDescription>Interface de scan des QR codes pour les agents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="max-w-md mx-auto text-center py-12">
                    <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <QrCode className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Scanner un billet</h3>
                    <p className="text-muted-foreground mb-6">
                      Utilisez l{"'"}application mobile de contrôle pour scanner les QR codes des billets et vérifier leur validité en temps réel.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-muted rounded-lg text-sm">
                        <span>Billets scannés aujourd{"'"}hui</span>
                        <span className="font-bold">234</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted rounded-lg text-sm">
                        <span>Billets valides</span>
                        <span className="font-bold text-green-600">228</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted rounded-lg text-sm">
                        <span>Billets invalides</span>
                        <span className="font-bold text-red-600">6</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Derniers contrôles</CardTitle>
                  <CardDescription>Historique des scans récents</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Heure</TableHead>
                        <TableHead>N° Billet</TableHead>
                        <TableHead>Voyageur</TableHead>
                        <TableHead>Trajet</TableHead>
                        <TableHead>Agent</TableHead>
                        <TableHead>Résultat</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>14:32</TableCell>
                        <TableCell className="font-mono">G2118851099</TableCell>
                        <TableCell>Marie Obame</TableCell>
                        <TableCell>Owendo → Franceville</TableCell>
                        <TableCell>Agent 12</TableCell>
                        <TableCell><Badge className="bg-green-100 text-green-700">Valide</Badge></TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>14:28</TableCell>
                        <TableCell className="font-mono">G2118851098</TableCell>
                        <TableCell>Paul Nzeng</TableCell>
                        <TableCell>La Lopé → Booué</TableCell>
                        <TableCell>Agent 12</TableCell>
                        <TableCell><Badge className="bg-green-100 text-green-700">Valide</Badge></TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>14:15</TableCell>
                        <TableCell className="font-mono">G2118850033</TableCell>
                        <TableCell>Jacques Ndong</TableCell>
                        <TableCell>Owendo → La Lopé</TableCell>
                        <TableCell>Agent 08</TableCell>
                        <TableCell><Badge className="bg-red-100 text-red-700">Expiré</Badge></TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
