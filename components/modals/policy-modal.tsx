"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface PolicyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PolicyModal({ isOpen, onClose }: PolicyModalProps) {
  const [formData, setFormData] = useState({
    policyName: "",
    userRole: "engineer",
    minTrustScore: 70,
    service: "ssh",
    action: "allow",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "minTrustScore" ? Number.parseInt(value) : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle policy creation
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-card-foreground mb-6">Create New Policy</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">Policy Name</label>
            <input
              type="text"
              name="policyName"
              value={formData.policyName}
              onChange={handleChange}
              placeholder="e.g., Engineering-SSH-Access"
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
            <label className="block text-sm font-medium text-card-foreground mb-2">
              Minimum Trust Score: <span className="text-primary font-semibold">{formData.minTrustScore}%</span>
            </label>
            <input
              type="range"
              name="minTrustScore"
              min="0"
              max="100"
              value={formData.minTrustScore}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">Service</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-input border border-border rounded-lg text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="ssh">SSH</option>
              <option value="http">HTTP</option>
              <option value="db">Database</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">Action</label>
            <select
              name="action"
              value={formData.action}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-input border border-border rounded-lg text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="allow">Allow</option>
              <option value="deny">Deny</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Policy
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
