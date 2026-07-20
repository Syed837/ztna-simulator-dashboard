"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface SimulationFormProps {
  onSimulate: (data: any) => void
}

export function SimulationForm({ onSimulate }: SimulationFormProps) {
  const [formData, setFormData] = useState({
    userName: "",
    userRole: "engineer",
    deviceName: "",
    deviceTrustScore: 70,
    serviceRequested: "ssh",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSimulate(formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "deviceTrustScore" ? Number.parseInt(value) : value,
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-card-foreground mb-2">User Name</label>
        <input
          type="text"
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          placeholder="user@example.com"
          className="w-full px-3 py-2 bg-input border border-border rounded-lg text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-card-foreground mb-2">User Role</label>
        <select
          name="userRole"
          value={formData.userRole}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-input border border-border rounded-lg text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="engineer">Engineer</option>
          <option value="admin">Admin</option>
          <option value="contractor">Contractor</option>
          <option value="guest">Guest</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-card-foreground mb-2">Device Name</label>
        <input
          type="text"
          name="deviceName"
          value={formData.deviceName}
          onChange={handleChange}
          placeholder="LAPTOP-001"
          className="w-full px-3 py-2 bg-input border border-border rounded-lg text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-card-foreground mb-2">
          Device Trust Score: <span className="text-primary font-semibold">{formData.deviceTrustScore}%</span>
        </label>
        <input
          type="range"
          name="deviceTrustScore"
          min="0"
          max="100"
          value={formData.deviceTrustScore}
          onChange={handleChange}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-card-foreground mb-2">Service Requested</label>
        <select
          name="serviceRequested"
          value={formData.serviceRequested}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-input border border-border rounded-lg text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="ssh">SSH</option>
          <option value="http">HTTP</option>
          <option value="db">Database</option>
        </select>
      </div>

      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2">
        Simulate Request
      </Button>
    </form>
  )
}
