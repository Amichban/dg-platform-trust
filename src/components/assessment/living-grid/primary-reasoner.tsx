'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Eye, FileText, Clock, Zap } from 'lucide-react'

interface DimensionScoreProps {
  dimension: string
  score: number
  maturityLevel: number
  maturityLabel: string
  maturityDescription: string
  answeredQuestions: number
  totalQuestions: number
  evidenceCount: number
  onViewEvidence?: () => void
  onViewTrace?: () => void
}

const dimensionDisplayNames: Record<string, string> = {
  DATA_GOVERNANCE: 'Data Governance',
  DATA_QUALITY: 'Data Quality',
  DATA_ARCHITECTURE: 'Data Architecture',
  METADATA_MANAGEMENT: 'Metadata Management',
  DATA_SECURITY: 'Data Security',
  MASTER_REFERENCE_DATA: 'Master & Reference Data',
  DATA_STORAGE_OPERATIONS: 'Data Storage & Operations',
  DATA_INTEGRATION: 'Data Integration',
}

const dimensionBadgeVariants: Record<string, 'governance' | 'quality' | 'architecture' | 'metadata' | 'security' | 'master' | 'storage' | 'integration'> = {
  DATA_GOVERNANCE: 'governance',
  DATA_QUALITY: 'quality',
  DATA_ARCHITECTURE: 'architecture',
  METADATA_MANAGEMENT: 'metadata',
  DATA_SECURITY: 'security',
  MASTER_REFERENCE_DATA: 'master',
  DATA_STORAGE_OPERATIONS: 'storage',
  DATA_INTEGRATION: 'integration',
}

export function PrimaryReasoner({
  dimension,
  score,
  maturityLevel,
  maturityLabel,
  maturityDescription,
  answeredQuestions,
  totalQuestions,
  evidenceCount,
  onViewEvidence,
  onViewTrace,
}: DimensionScoreProps) {
  const displayName = dimensionDisplayNames[dimension] || dimension
  const badgeVariant = dimensionBadgeVariants[dimension] || 'default'
  const completion = (answeredQuestions / totalQuestions) * 100

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant={badgeVariant}>{displayName}</Badge>
          <CardTitle className="text-gray-900 font-normal">
            Dimension Assessment
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onViewEvidence}>
            <FileText className="w-4 h-4 mr-1" />
            Evidence ({evidenceCount})
          </Button>
          <Button variant="ghost" size="sm" onClick={onViewTrace}>
            <Eye className="w-4 h-4 mr-1" />
            X-Ray
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Score Display */}
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center p-4 border border-gray-200">
            <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-2">
              Score
            </p>
            <p className="text-4xl font-light text-accent">{score}</p>
            <p className="text-[9px] text-gray-400 mt-1">out of 100</p>
          </div>

          <div className="text-center p-4 border border-gray-200">
            <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-2">
              Maturity Level
            </p>
            <p className="text-4xl font-light text-gray-900">{maturityLevel}</p>
            <p className="text-[9px] text-gray-400 mt-1">of 5</p>
          </div>

          <div className="text-center p-4 border border-gray-200">
            <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-2">
              Completion
            </p>
            <p className="text-4xl font-light text-gray-900">
              {Math.round(completion)}%
            </p>
            <p className="text-[9px] text-gray-400 mt-1">
              {answeredQuestions}/{totalQuestions} questions
            </p>
          </div>
        </div>

        {/* Maturity Label */}
        <div className="p-4 bg-gray-50 border-l-2 border-accent">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-gray-900">
              {maturityLabel}
            </span>
          </div>
          <p className="text-sm text-gray-600">{maturityDescription}</p>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] text-gray-400 uppercase tracking-wider">
              Assessment Progress
            </span>
            <span className="text-[9px] text-gray-600 font-medium">
              {answeredQuestions} of {totalQuestions}
            </span>
          </div>
          <Progress value={completion} />
        </div>

        {/* Metadata */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4 text-[9px] text-gray-400">
            <span className="flex items-center gap-1">
              <FileText className="w-3 h-3" />
              {evidenceCount} evidence items
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Last updated: Just now
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
