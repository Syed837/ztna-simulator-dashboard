"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShieldCheck, Settings, BarChart3, FileText, Zap } from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()

  const navigation = [
    { href: "/", label: "Dashboard", icon: BarChart3 },
    { href: "/policies", label: "Policies", icon: Settings },
    { href: "/simulate", label: "Simulate", icon: Zap },
    { href: "/audit", label: "Audit Logs", icon: FileText },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
