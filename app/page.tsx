"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, Users, Clock, DollarSign, Settings } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="py-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">HR Dashboard</h1>
          <Link href="/dashboard">
            <Button>
              Go to Dashboard <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </header>

        {/* Hero */}
        <section className="py-20">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-5xl font-bold text-foreground mb-6">Modern HR Management Platform</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Complete solution for managing employees, attendance, payroll, and analytics all in one place.
            </p>
            <Link href="/dashboard">
              <Button size="lg">Access Dashboard</Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <h3 className="text-3xl font-bold text-foreground mb-12 text-center">Features</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "User Management", desc: "Manage system users with role-based access control" },
              { icon: BarChart3, title: "Analytics", desc: "Comprehensive dashboards with real-time metrics" },
              { icon: Clock, title: "Attendance", desc: "Track employee attendance and working hours" },
              { icon: DollarSign, title: "Payroll", desc: "Generate salary slips and manage compensation" },
              { icon: Users, title: "Employees", desc: "Complete employee database with profiles" },
              { icon: Settings, title: "Settings", desc: "Customize company and system preferences" },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <div key={i} className="bg-card p-6 rounded-lg border border-border hover:border-primary transition">
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
