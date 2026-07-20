"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PolicyTable } from "@/components/tables/policy-table"
import { PolicyModal } from "@/components/modals/policy-modal"

export function PolicyManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
          Add Policy
        </Button>
      </div>

      <Card className="border-border">
        <PolicyTable />
      </Card>

      <PolicyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
