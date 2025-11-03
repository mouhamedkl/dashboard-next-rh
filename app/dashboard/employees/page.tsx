"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react"

const sampleEmployees = [
  {
    id: "EMP001",
    name: "Alice Johnson",
    position: "Senior Developer",
    department: "Engineering",
    joinDate: "2022-01-15",
    salary: "$95,000",
  },
  {
    id: "EMP002",
    name: "Bob Smith",
    position: "Product Manager",
    department: "Product",
    joinDate: "2021-06-20",
    salary: "$85,000",
  },
  {
    id: "EMP003",
    name: "Carol Davis",
    position: "Sales Executive",
    department: "Sales",
    joinDate: "2023-03-10",
    salary: "$65,000",
  },
]

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [employees, setEmployees] = useState(sampleEmployees)

  const filteredEmployees = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) || e.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Employees Management</h1>
          <p className="text-muted-foreground mt-2">Manage employee information and records</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" /> Add Employee
        </Button>
      </div>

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
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Employee ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Position</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Department</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Salary</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="border-b border-border hover:bg-accent/50 transition">
                    <td className="py-3 px-4 font-mono text-sm">{emp.id}</td>
                    <td className="py-3 px-4">{emp.name}</td>
                    <td className="py-3 px-4">{emp.position}</td>
                    <td className="py-3 px-4">{emp.department}</td>
                    <td className="py-3 px-4 font-semibold">{emp.salary}</td>
                    <td className="py-3 px-4 flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive">
                        <Trash2 className="w-4 h-4" />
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
