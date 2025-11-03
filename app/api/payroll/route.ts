import { type NextRequest, NextResponse } from "next/server"

const payroll = [
  {
    id: 1,
    employeeId: "EMP001",
    month: "2024-01",
    baseSalary: 85000,
    deductions: 5200,
    bonuses: 2000,
    netSalary: 81800,
    status: "PAID",
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ data: payroll, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch payroll", success: false }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newPayroll = { id: payroll.length + 1, ...body, status: "GENERATED" }
    return NextResponse.json({ data: newPayroll, success: true, message: "Payroll generated" }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate payroll", success: false }, { status: 400 })
  }
}
