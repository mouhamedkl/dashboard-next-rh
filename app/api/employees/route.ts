import { type NextRequest, NextResponse } from "next/server"

const employees = [
  {
    id: "EMP001",
    firstName: "Alice",
    lastName: "Johnson",
    email: "alice@example.com",
    position: "Senior Developer",
    department: "Engineering",
    joinDate: "2022-01-15",
    salary: 95000,
  },
  {
    id: "EMP002",
    firstName: "Bob",
    lastName: "Smith",
    email: "bob@example.com",
    position: "Product Manager",
    department: "Product",
    joinDate: "2021-06-20",
    salary: 85000,
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ data: employees, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch employees", success: false }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newEmployee = {
      id: `EMP${String(employees.length + 1).padStart(3, "0")}`,
      ...body,
    }

    return NextResponse.json(
      { data: newEmployee, success: true, message: "Employee created successfully" },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Failed to create employee", success: false }, { status: 400 })
  }
}
