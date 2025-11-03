"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Check, X, Clock, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { LeaveRequestForm } from "@/components/forms/leave-request-form"

const sampleLeaves = [
  {
    id: 1,
    employeeId: "EMP001",
    name: "Alice Johnson",
    type: "ANNUAL",
    startDate: "2024-01-20",
    endDate: "2024-01-25",
    days: 5,
    status: "PENDING",
    reason: "Vacation",
  },
  {
    id: 2,
    employeeId: "EMP002",
    name: "Bob Smith",
    type: "SICK",
    startDate: "2024-01-16",
    endDate: "2024-01-16",
    days: 1,
    status: "APPROVED",
    reason: "Medical",
  },
  {
    id: 3,
    employeeId: "EMP003",
    name: "Carol Davis",
    type: "PERSONAL",
    startDate: "2024-02-01",
    endDate: "2024-02-02",
    days: 2,
    status: "REJECTED",
    reason: "Family matter",
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "APPROVED":
      return <Check className="w-4 h-4 text-green-600" />
    case "REJECTED":
      return <X className="w-4 h-4 text-red-600" />
    case "PENDING":
      return <Clock className="w-4 h-4 text-yellow-600" />
    default:
      return null
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "APPROVED":
      return "bg-green-100 text-green-700"
    case "REJECTED":
      return "bg-red-100 text-red-700"
    case "PENDING":
      return "bg-yellow-100 text-yellow-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

export default function LeavesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("ALL")
  const [leaves, setLeaves] = useState(sampleLeaves)

  const filteredLeaves = leaves.filter(
    (l) =>
      (filterStatus === "ALL" || l.status === filterStatus) &&
      (l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.employeeId.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleApproveLeave = (id: number) => {
    setLeaves(leaves.map((l) => (l.id === id ? { ...l, status: "APPROVED" } : l)))
  }

  const handleRejectLeave = (id: number) => {
    setLeaves(leaves.map((l) => (l.id === id ? { ...l, status: "REJECTED" } : l)))
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Leave Management</h1>
          <p className="text-muted-foreground mt-2">Manage employee leave requests and approvals</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" /> Request Leave
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Request Leave</DialogTitle>
              <DialogDescription>Submit a new leave request</DialogDescription>
            </DialogHeader>
            <LeaveRequestForm onSubmit={(data) => console.log("Leave request:", data)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-card mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-2 flex-wrap">
            {["ALL", "PENDING", "APPROVED", "REJECTED"].map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? "default" : "outline"}
                onClick={() => setFilterStatus(status)}
              >
                {status}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search leave requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-0 bg-transparent"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredLeaves.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No leave requests found</p>
            ) : (
              filteredLeaves.map((leave) => (
                <div
                  key={leave.id}
                  className="border border-border rounded-lg p-4 hover:bg-accent/50 transition flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(leave.status)}
                      <div>
                        <p className="font-semibold">{leave.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {leave.type} Leave • {leave.days} day{leave.days !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {leave.startDate} to {leave.endDate} • {leave.reason}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(leave.status)}`}>
                      {leave.status}
                    </span>
                    {leave.status === "PENDING" && (
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 bg-transparent"
                          onClick={() => handleApproveLeave(leave.id)}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 bg-transparent"
                          onClick={() => handleRejectLeave(leave.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
