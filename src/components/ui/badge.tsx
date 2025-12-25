'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center px-1.5 py-0.5 text-[9px] uppercase tracking-wider font-medium',
  {
    variants: {
      variant: {
        default: 'bg-gray-100 text-gray-600',
        // Role badges
        panelist: 'bg-blue-100 text-blue-600',
        stakeholder: 'bg-purple-100 text-purple-600',
        admin: 'bg-black text-white',
        auditor: 'bg-gray-800 text-white',
        // Priority badges
        must: 'bg-red-50 text-red-600 border border-red-200',
        should: 'bg-orange-50 text-orange-600 border border-orange-200',
        could: 'bg-gray-50 text-gray-500 border border-gray-200',
        // Status badges
        draft: 'bg-gray-100 text-gray-600',
        active: 'bg-teal-50 text-teal-600',
        complete: 'bg-green-50 text-green-600',
        gap: 'bg-red-50 text-red-600',
        // DAMA dimensions
        governance: 'bg-indigo-50 text-indigo-600',
        quality: 'bg-emerald-50 text-emerald-600',
        architecture: 'bg-cyan-50 text-cyan-600',
        metadata: 'bg-violet-50 text-violet-600',
        security: 'bg-rose-50 text-rose-600',
        master: 'bg-amber-50 text-amber-600',
        storage: 'bg-slate-50 text-slate-600',
        integration: 'bg-sky-50 text-sky-600',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
