import { connectDB } from '@/lib/db'
import User from '@/models/User'

// GET /api/users
export async function GET() {
  await connectDB()

  const users = await User.find()
  return Response.json({ users })
}

// POST /api/users
export async function POST(request) {
  await connectDB()

  const body = await request.json()
  const { name, email } = body

  const user = await User.create({ name, email })

  return Response.json({ user }, { status: 201 })
}