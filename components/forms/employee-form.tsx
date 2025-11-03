"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface EmployeeFormProps {
  onSubmit?: (data: any) => void
  initialData?: any
}

export function EmployeeForm({ onSubmit, initialData }: EmployeeFormProps) {
  const [formData, setFormData] = useState(
    initialData || {
      firstName: "",
      lastName: "",
      email: "",
      position: "",
      department: "",
      joinDate: "",
      baseSalary: "",
    },
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(formData)
  }

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle>{initialData ? "Edit Employee" : "Add New Employee"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <Input placeholder="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
            <Input
              placeholder="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input placeholder="Position" name="position" value={formData.position} onChange={handleChange} required />
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="border border-input rounded-md px-3 py-2 bg-background"
              required
            >
              <option value="">Select Department</option>
              <option value="Engineering">Engineering</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
              <option value="Operations">Operations</option>
              <option value="Marketing">Marketing</option>
            </select>
            <Input
              placeholder="Join Date"
              type="date"
              name="joinDate"
              value={formData.joinDate}
              onChange={handleChange}
              required
            />
            <Input
              placeholder="Base Salary"
              type="number"
              name="baseSalary"
              value={formData.baseSalary}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit">Save Employee</Button>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
