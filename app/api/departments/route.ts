import { type NextRequest, NextResponse } from "next/server"

const departments = [
  {
    id: 1,
    name: "Engineering",
    manager: "John Tech",
    employees: 85,
    budget: 250000,
  },
  {
    id: 2,
    name: "Sales",
    manager: "Sarah Sales",
    employees: 45,
    budget: 150000,
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ data: departments, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch departments", success: false }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newDepartment = {
      id: Math.max(...departments.map((d) => d.id)) + 1,
      ...body,
    }

    return NextResponse.json(
      { data: newDepartment, success: true, message: "Department created successfully" },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Failed to create department", success: false }, { status: 400 })
  }
}
