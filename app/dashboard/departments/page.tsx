"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Edit, Trash2, Users, DollarSign, Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const sampleDepartments = [
  {
    id: 1,
    name: "Engineering",
    manager: "John Tech",
    managerId: "EMP001",
    employees: 85,
    budget: 250000,
    description: "Software development and technical infrastructure",
  },
  {
    id: 2,
    name: "Sales",
    manager: "Sarah Sales",
    managerId: "EMP002",
    employees: 45,
    budget: 150000,
    description: "Sales and business development",
  },
  {
    id: 3,
    name: "HR",
    manager: "Alice HR",
    managerId: "EMP003",
    employees: 15,
    budget: 50000,
    description: "Human resources and recruitment",
  },
  {
    id: 4,
    name: "Operations",
    manager: "Bob Ops",
    managerId: "EMP004",
    employees: 60,
    budget: 180000,
    description: "Business operations and logistics",
  },
]

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState(sampleDepartments)
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    manager: "",
    budget: "",
    description: "",
  })

  const filteredDepartments = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.manager.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddDepartment = () => {
    if (formData.name.trim()) {
      const newDepartment = {
        id: Math.max(...departments.map((d) => d.id)) + 1,
        name: formData.name,
        manager: formData.manager,
        managerId: "EMP000",
        employees: 0,
        budget: Number.parseInt(formData.budget) || 0,
        description: formData.description,
      }
      setDepartments([...departments, newDepartment])
      setFormData({ name: "", manager: "", budget: "", description: "" })
      setShowAddDialog(false)
    }
  }

  const handleDeleteDepartment = (id: number) => {
    setDepartments(departments.filter((d) => d.id !== id))
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Departments & Teams</h1>
          <p className="text-muted-foreground mt-2">Manage organizational structure and teams</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" /> Add Department
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Department</DialogTitle>
              <DialogDescription>Add a new department to your organization</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold mb-2 block">Department Name</label>
                <Input
                  placeholder="e.g., Marketing"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">Department Manager</label>
                <Input
                  placeholder="Manager name"
                  value={formData.manager}
                  onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">Budget</label>
                <Input
                  placeholder="Budget amount"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">Description</label>
                <textarea
                  placeholder="Department description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="border border-input rounded px-3 py-2 bg-background w-full"
                  rows={3}
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddDepartment}>Create Department</Button>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-card mb-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-0 bg-transparent"
            />
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDepartments.map((dept) => (
          <Card key={dept.id} className="bg-card hover:shadow-lg transition">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl">{dept.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">Manager: {dept.manager}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => handleDeleteDepartment(dept.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{dept.description}</p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Employees</p>
                  <p className="text-2xl font-bold flex items-center gap-1">
                    <Users className="w-5 h-5 text-primary" /> {dept.employees}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Budget</p>
                  <p className="text-2xl font-bold flex items-center gap-1">
                    <DollarSign className="w-5 h-5 text-green-600" /> {(dept.budget / 1000).toFixed(0)}K
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
