import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { AccessSimulation } from "@/components/pages/access-simulation"

export default function SimulatePage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6 lg:p-8">
          <AccessSimulation />
        </main>
      </div>
    </div>
  )
}
