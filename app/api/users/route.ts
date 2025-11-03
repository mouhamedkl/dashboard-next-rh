import { type NextRequest, NextResponse } from "next/server"

const users = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "ADMIN",
    status: "Active",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "HR_MANAGER",
    status: "Active",
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ data: users, success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch users", success: false }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newUser = {
      id: String(users.length + 1),
      ...body,
      status: "Active",
    }

    return NextResponse.json({ data: newUser, success: true, message: "User created successfully" }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create user", success: false }, { status: 400 })
  }
}
