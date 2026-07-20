import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { PolicyManagement } from "@/components/pages/policy-management"

export default function PoliciesPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6 lg:p-8">
          <PolicyManagement />
        </main>
      </div>
    </div>
  )
}
