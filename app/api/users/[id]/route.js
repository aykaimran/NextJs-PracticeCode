import { connectDB } from '@/lib/db'
import User from '@/models/User'

// GET /api/users/:id
export async function GET(request, { params }) {
  await connectDB()

  const user = await User.findById(params.id)

  if (!user) {
    return Response.json({ error: 'User not found' }, { status: 404 })
  }

  return Response.json({ user })
}

// DELETE /api/users/:id
export async function DELETE(request, { params }) {
  await connectDB()

  await User.findByIdAndDelete(params.id)

  return Response.json({ message: 'Deleted' })
}




// to use it
// 'use client'

// import { useEffect, useState } from 'react'

// export default function Users() {
//   const [users, setUsers] = useState([])

//   useEffect(() => { 
//     fetch('/api/users')
//       .then(res => res.json())
//       .then(data => setUsers(data.users))
//   }, [])

//   return (
//     <div>
//       {users.map(u => <p key={u._id}>{u.name}</p>)}
//     </div>
//   )
// }