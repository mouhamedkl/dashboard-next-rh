import { type NextRequest, NextResponse } from "next/server"

const attendance = [
  {
    id: 1,
    employeeId: "EMP001",
    date: "2024-01-15",
    status: "PRESENT",
    checkInTime: "09:00",
    checkOutTime: "17:30",
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ data: attendance, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch attendance", success: false }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newAttendance = { id: attendance.length + 1, ...body }
    return NextResponse.json({ data: newAttendance, success: true, message: "Attendance recorded" }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to record attendance", success: false }, { status: 400 })
  }
}
