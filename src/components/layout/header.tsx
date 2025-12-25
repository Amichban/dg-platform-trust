'use client'

import { signOut, useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { LogOut, User } from 'lucide-react'

interface HeaderProps {
  title?: string
  description?: string
}

export function Header({ title, description }: HeaderProps) {
  const { data: session } = useSession()

  return (
    <header className="h-14 border-b border-gray-200 bg-white px-6 flex items-center justify-between">
      <div>
        {title && (
          <h1 className="text-[10px] font-light text-gray-500 uppercase tracking-widest">
            {title}
          </h1>
        )}
        {description && (
          <p className="text-sm text-gray-900 mt-0.5">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        {session?.user && (
          <>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="w-4 h-4" />
              <span>{session.user.email}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: '/login' })}
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </>
        )}
      </div>
    </header>
  )
}
