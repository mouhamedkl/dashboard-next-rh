"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { useState } from "react"

const analyticsData = {
  headcount: [
    { month: "Jan", count: 220 },
    { month: "Feb", count: 235 },
    { month: "Mar", count: 245 },
    { month: "Apr", count: 250 },
    { month: "May", count: 255 },
    { month: "Jun", count: 260 },
  ],
  turnover: [
    { month: "Jan", joined: 8, left: 2 },
    { month: "Feb", joined: 12, left: 1 },
    { month: "Mar", joined: 5, left: 3 },
    { month: "Apr", joined: 10, left: 2 },
    { month: "May", joined: 15, left: 4 },
    { month: "Jun", joined: 7, left: 1 },
  ],
  attendance: [
    { week: "Week 1", percentage: 96 },
    { week: "Week 2", percentage: 94 },
    { week: "Week 3", percentage: 98 },
    { week: "Week 4", percentage: 95 },
  ],
  salaryDistribution: [
    { range: "$40-60K", count: 25 },
    { range: "$60-80K", count: 45 },
    { range: "$80-100K", count: 60 },
    { range: "$100K+", count: 30 },
  ],
  departmentCosts: [
    { name: "Engineering", value: 85000, employees: 85 },
    { name: "Sales", value: 35000, employees: 45 },
    { name: "Operations", value: 28000, employees: 60 },
    { name: "HR", value: 12000, employees: 15 },
    { name: "Marketing", value: 18000, employees: 25 },
  ],
  leavesByType: [
    { type: "Annual", count: 145 },
    { type: "Sick", count: 67 },
    { type: "Personal", count: 43 },
    { type: "Maternity", count: 8 },
  ],
}

const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("6months")

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Analytics & Reports</h1>
          <p className="text-muted-foreground mt-2">View HR metrics and insights</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" /> Export Report
        </Button>
      </div>

      {/* Date Range Selector */}
      <div className="mb-6 flex gap-2">
        {["1month", "3months", "6months", "1year"].map((range) => (
          <Button
            key={range}
            variant={dateRange === range ? "default" : "outline"}
            onClick={() => setDateRange(range)}
            size="sm"
          >
            {range === "1month"
              ? "1 Month"
              : range === "3months"
                ? "3 Months"
                : range === "6months"
                  ? "6 Months"
                  : "1 Year"}
          </Button>
        ))}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Headcount Trend */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Headcount Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.headcount}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Joins vs Exits */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Joins vs Exits</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.turnover}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="joined" fill="#10b981" />
                <Bar dataKey="left" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Attendance Rate */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Weekly Attendance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={analyticsData.attendance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="percentage" fill="#3b82f6" stroke="#3b82f6" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Salary Distribution */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Salary Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.salaryDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" />
                <YAxis dataKey="range" type="category" />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Cost Allocation */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Department Cost Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.departmentCosts}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${(value / 1000).toFixed(0)}K`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analyticsData.departmentCosts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Leave Requests by Type */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Leave Requests by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.leavesByType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Employees</p>
            <p className="text-3xl font-bold text-foreground mt-2">260</p>
            <p className="text-xs text-green-600 mt-2">+2.0% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Avg Attendance Rate</p>
            <p className="text-3xl font-bold text-foreground mt-2">95.8%</p>
            <p className="text-xs text-green-600 mt-2">+0.8% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Employee Turnover Rate</p>
            <p className="text-3xl font-bold text-foreground mt-2">1.2%</p>
            <p className="text-xs text-red-600 mt-2">+0.2% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Monthly Payroll</p>
            <p className="text-3xl font-bold text-foreground mt-2">$1.2M</p>
            <p className="text-xs text-green-600 mt-2">+3.5% from last month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
