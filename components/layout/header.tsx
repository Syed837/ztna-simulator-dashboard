"use client"

import { usePathname } from "next/navigation"

export function Header() {
  const pathname = usePathname()

  const getPageTitle = () => {
    switch (pathname) {
      case "/":
        return "Dashboard Overview"
      case "/policies":
        return "Policy Management"
      case "/simulate":
        return "Access Simulation"
      case "/audit":
        return "Audit Logs"
      default:
        return "ZTNA Simulator"
    }
  }

  return (
    <header className="border-b border-border bg-card">
      <div className="px-6 lg:px-8 py-4">
      </div>
    </header>
  )
}
