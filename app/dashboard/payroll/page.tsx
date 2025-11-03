"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Download, Plus, Eye } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const salarySamples = [
  {
    id: 1,
    employeeId: "EMP001",
    name: "Alice Johnson",
    month: "January 2024",
    baseSalary: 85000,
    deductions: 5200,
    bonuses: 2000,
    netSalary: 81800,
    status: "PAID",
  },
  {
    id: 2,
    employeeId: "EMP002",
    name: "Bob Smith",
    month: "January 2024",
    baseSalary: 75000,
    deductions: 4500,
    bonuses: 1500,
    netSalary: 72000,
    status: "PAID",
  },
  {
    id: 3,
    employeeId: "EMP003",
    name: "Carol Davis",
    month: "January 2024",
    baseSalary: 65000,
    deductions: 3900,
    bonuses: 1000,
    netSalary: 62100,
    status: "GENERATED",
  },
]

export default function PayrollPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMonth, setSelectedMonth] = useState("2024-01")
  const [salaries, setSalaries] = useState(salarySamples)
  const [selectedSlip, setSelectedSlip] = useState<(typeof salarySamples)[0] | null>(null)

  const filteredSalaries = salaries.filter((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const totalPayroll = filteredSalaries.reduce((sum, s) => sum + s.netSalary, 0)
  const totalDeductions = filteredSalaries.reduce((sum, s) => sum + s.deductions, 0)
  const totalBonuses = filteredSalaries.reduce((sum, s) => sum + s.bonuses, 0)

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Payroll Management</h1>
          <p className="text-muted-foreground mt-2">Generate and manage salary slips</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" /> Generate Payroll
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="bg-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Payroll</p>
            <p className="text-3xl font-bold text-foreground mt-2">${(totalPayroll / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground mt-2">{filteredSalaries.length} employees</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Bonuses</p>
            <p className="text-3xl font-bold text-green-600 mt-2">${(totalBonuses / 1000).toFixed(1)}K</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Deductions</p>
            <p className="text-3xl font-bold text-red-600 mt-2">${(totalDeductions / 1000).toFixed(1)}K</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-48"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search salary records..."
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
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Base Salary</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Deductions</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Bonuses</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Net Salary</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSalaries.map((salary) => (
                  <tr key={salary.id} className="border-b border-border hover:bg-accent/50 transition">
                    <td className="py-3 px-4 font-medium">{salary.name}</td>
                    <td className="py-3 px-4">${(salary.baseSalary / 1000).toFixed(0)}K</td>
                    <td className="py-3 px-4 text-red-600">${(salary.deductions / 1000).toFixed(1)}K</td>
                    <td className="py-3 px-4 text-green-600">${(salary.bonuses / 1000).toFixed(1)}K</td>
                    <td className="py-3 px-4 font-semibold">${(salary.netSalary / 1000).toFixed(1)}K</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          salary.status === "PAID" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {salary.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedSlip(salary)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Salary Slip - {selectedSlip?.name}</DialogTitle>
                          </DialogHeader>
                          {selectedSlip && <SalarySlipPreview slip={selectedSlip} />}
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </td>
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

function SalarySlipPreview({ slip }: { slip: (typeof salarySamples)[0] }) {
  return (
    <div className="space-y-4 py-4">
      <div className="border-b border-border pb-4">
        <p className="text-sm text-muted-foreground">Employee ID</p>
        <p className="font-semibold">{slip.employeeId}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Month</p>
          <p className="font-semibold">{slip.month}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Status</p>
          <span
            className={`px-2 py-1 rounded text-xs font-semibold ${
              slip.status === "PAID" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
            }`}
          >
            {slip.status}
          </span>
        </div>
      </div>

      <div className="border-t border-b border-border py-4 space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Base Salary</span>
          <span className="font-semibold">${(slip.baseSalary / 1000).toFixed(0)}K</span>
        </div>
        <div className="flex justify-between text-green-600">
          <span>Bonuses</span>
          <span className="font-semibold">+${(slip.bonuses / 1000).toFixed(1)}K</span>
        </div>
        <div className="flex justify-between text-red-600">
          <span>Deductions</span>
          <span className="font-semibold">-${(slip.deductions / 1000).toFixed(1)}K</span>
        </div>
      </div>

      <div className="flex justify-between text-lg font-bold">
        <span>Net Salary</span>
        <span>${(slip.netSalary / 1000).toFixed(1)}K</span>
      </div>
    </div>
  )
}
