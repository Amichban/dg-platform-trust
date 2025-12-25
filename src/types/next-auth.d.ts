import { Role } from '@prisma/client'
import 'next-auth'

declare module 'next-auth' {
  interface User {
    id: string
  }

  interface Session {
    user: {
      id: string
      email: string
      name?: string | null
      image?: string | null
      tenants: {
        id: string
        name: string
        slug: string
        role: Role
      }[]
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    sub: string
  }
}
