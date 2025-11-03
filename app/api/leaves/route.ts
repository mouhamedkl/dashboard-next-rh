import { type NextRequest, NextResponse } from "next/server"

const leaves = [
  {
    id: 1,
    employeeId: "EMP001",
    type: "ANNUAL",
    startDate: "2024-01-20",
    endDate: "2024-01-25",
    status: "PENDING",
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ data: leaves, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch leaves", success: false }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newLeave = { id: leaves.length + 1, ...body, status: "PENDING" }
    return NextResponse.json({ data: newLeave, success: true, message: "Leave request submitted" }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create leave request", success: false }, { status: 400 })
  }
}
