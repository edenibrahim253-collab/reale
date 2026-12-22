import { useTranslation } from "@/i18n-context"

export default function AgentsPage() {
  const { t } = useTranslation()

  const agents = [
    {
      id: "1",
      name: "Samuel T.",
      role: "Senior Agent",
      experience: 5,
      specialty: "Luxury Villas & Homes",
      image: "/globe.svg",
    },
    {
      id: "2",
      name: "Mariam K.",
      role: "Premium Agent",
      experience: 3,
      specialty: "Apartments & Condos",
      image: "/globe.svg",
    },
    {
      id: "3",
      name: "Daniel M.",
      role: "Investment Specialist",
      experience: 7,
      specialty: "Commercial Properties",
      image: "/globe.svg",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
        <h1 className="text-4xl font-bold text-secondary mb-8">
          {t("meetOurAgents")}
        </h1>
        
        <div className="grid grid-cols-1 sm:col-2 lg:col-3 gap-6">
          {agents.map((agent) => (
            <div key={agent.id} className="border rounded-lg border-border p-6 hover:shadow-lg hover:transition-shadow duration-300">
              <div className="rounded-xl h-48 bg-gradient-to-br from-primary/10 to-secondary/10 mb-4"></div>
              <h3 className="font-medium text-secondary mb-2">{agent.name}</h3>
              <p className="text-muted text-sm">{t("role", { role: agent.role })}</p>
              <p className="text-muted text-xs">{t("yearsExperience", { years: agent.experience })}</p>
              <p className="text-muted text-sm mt-1">{t("specialty", { specialty: agent.specialty })}</p>
              <button className="mt-4 w-full px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors">
                {t("contactAgent")}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}