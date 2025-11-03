"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, CheckCircle, XCircle, Clock, Download } from "lucide-react"

const sampleAttendance = [
  {
    id: 1,
    employeeId: "EMP001",
    name: "Alice Johnson",
    date: "2024-01-15",
    status: "PRESENT",
    checkInTime: "09:00",
    checkOutTime: "17:30",
    hoursWorked: 8.5,
  },
  {
    id: 2,
    employeeId: "EMP002",
    name: "Bob Smith",
    date: "2024-01-15",
    status: "LATE",
    checkInTime: "09:45",
    checkOutTime: "18:00",
    hoursWorked: 8.25,
  },
  {
    id: 3,
    employeeId: "EMP003",
    name: "Carol Davis",
    date: "2024-01-15",
    status: "ABSENT",
    checkInTime: "-",
    checkOutTime: "-",
    hoursWorked: 0,
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "PRESENT":
      return <CheckCircle className="w-4 h-4 text-green-600" />
    case "ABSENT":
      return <XCircle className="w-4 h-4 text-red-600" />
    case "LATE":
      return <Clock className="w-4 h-4 text-yellow-600" />
    default:
      return null
  }
}

export default function AttendancePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDate, setSelectedDate] = useState("2024-01-15")
  const [statusFilter, setStatusFilter] = useState("ALL")

  const filteredAttendance = sampleAttendance.filter((a) => {
    const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "ALL" || a.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Attendance Tracking</h1>
        <p className="text-muted-foreground mt-2">Monitor employee attendance and working hours</p>
      </div>

      <Card className="bg-card mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Select Date</label>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-48"
              />
            </div>
            <div className="flex-1">
              <label className="text-sm font-semibold mb-2 block">Filter by Status</label>
              <div className="flex gap-2 flex-wrap">
                {["ALL", "PRESENT", "LATE", "ABSENT"].map((status) => (
                  <Button
                    key={status}
                    variant={statusFilter === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStatusFilter(status)}
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="mt-8 md:mt-0 bg-transparent">
                <Download className="w-4 h-4 mr-2" /> Export Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-0 bg-transparent"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Employee</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Check In</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Check Out</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Hours Worked</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendance.map((att) => (
                  <tr key={att.id} className="border-b border-border hover:bg-accent/50 transition">
                    <td className="py-3 px-4 font-medium">{att.name}</td>
                    <td className="py-3 px-4">{att.date}</td>
                    <td className="py-3 px-4 flex items-center gap-2">
                      {getStatusIcon(att.status)}
                      <span className="font-semibold">{att.status}</span>
                    </td>
                    <td className="py-3 px-4">{att.checkInTime}</td>
                    <td className="py-3 px-4">{att.checkOutTime}</td>
                    <td className="py-3 px-4 font-semibold">{att.hoursWorked.toFixed(1)}h</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
