"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface LeaveRequestFormProps {
  onSubmit?: (data: any) => void
}

export function LeaveRequestForm({ onSubmit }: LeaveRequestFormProps) {
  const [formData, setFormData] = useState({
    leaveType: "ANNUAL",
    startDate: "",
    endDate: "",
    reason: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(formData)
    setFormData({
      leaveType: "ANNUAL",
      startDate: "",
      endDate: "",
      reason: "",
    })
  }

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle>Request Leave</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold mb-2 block">Leave Type</label>
            <select
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
              className="border border-input rounded-md px-3 py-2 bg-background w-full"
            >
              <option value="ANNUAL">Annual Leave</option>
              <option value="SICK">Sick Leave</option>
              <option value="PERSONAL">Personal Leave</option>
              <option value="MATERNITY">Maternity Leave</option>
              <option value="PATERNITY">Paternity Leave</option>
              <option value="UNPAID">Unpaid Leave</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Start Date</label>
              <Input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block">End Date</label>
              <Input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold mb-2 block">Reason</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Reason for leave"
              className="border border-input rounded-md px-3 py-2 bg-background w-full"
              rows={3}
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit">Submit Request</Button>
            <Button type="button" variant="outline">
              Clear
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
