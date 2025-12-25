'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FileText, User, MessageSquare, ExternalLink, ChevronRight } from 'lucide-react'

interface EvidenceItem {
  id: string
  kind: 'DOCUMENT' | 'STAKEHOLDER_RESPONSE' | 'SURVEY_ANSWER' | 'SYSTEM_METRIC'
  sourceRef: string
  snippet: string
  documentName?: string
  confidence?: number
}

interface EvidenceSidecarProps {
  evidences: EvidenceItem[]
  dimensionName?: string
  onViewDocument?: (id: string) => void
}

const kindIcons = {
  DOCUMENT: FileText,
  STAKEHOLDER_RESPONSE: User,
  SURVEY_ANSWER: MessageSquare,
  SYSTEM_METRIC: ExternalLink,
}

const kindLabels = {
  DOCUMENT: 'Document',
  STAKEHOLDER_RESPONSE: 'Stakeholder',
  SURVEY_ANSWER: 'Survey',
  SYSTEM_METRIC: 'System',
}

export function EvidenceSidecar({
  evidences,
  dimensionName,
  onViewDocument,
}: EvidenceSidecarProps) {
  const groupedByKind = evidences.reduce(
    (acc, evidence) => {
      if (!acc[evidence.kind]) {
        acc[evidence.kind] = []
      }
      acc[evidence.kind].push(evidence)
      return acc
    },
    {} as Record<string, EvidenceItem[]>
  )

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Evidence</CardTitle>
          <Badge variant="active">{evidences.length} items</Badge>
        </div>
        {dimensionName && (
          <p className="text-[9px] text-gray-400 mt-1">
            Supporting evidence for {dimensionName}
          </p>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {Object.entries(groupedByKind).map(([kind, items]) => {
          const Icon = kindIcons[kind as keyof typeof kindIcons]
          const label = kindLabels[kind as keyof typeof kindLabels]

          return (
            <div key={kind}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-3 h-3 text-gray-400" />
                <span className="text-[9px] text-gray-500 uppercase tracking-wider font-medium">
                  {label} ({items.length})
                </span>
              </div>

              <div className="space-y-2 pl-5">
                {items.map((evidence) => (
                  <div
                    key={evidence.id}
                    className="p-2 border border-gray-100 hover:border-gray-200 transition-colors group cursor-pointer"
                    onClick={() => onViewDocument?.(evidence.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        {evidence.documentName && (
                          <p className="text-xs font-medium text-gray-900 truncate">
                            {evidence.documentName}
                          </p>
                        )}
                        <p className="text-[9px] text-gray-500 line-clamp-2 mt-1">
                          "{evidence.snippet}"
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 ml-2" />
                    </div>

                    {evidence.confidence !== undefined && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-0.5 bg-gray-100">
                          <div
                            className="h-full bg-accent"
                            style={{ width: `${evidence.confidence * 100}%` }}
                          />
                        </div>
                        <span className="text-[8px] text-gray-400">
                          {Math.round(evidence.confidence * 100)}%
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })}

        {evidences.length === 0 && (
          <div className="text-center py-8">
            <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-500">No evidence collected yet</p>
            <p className="text-[9px] text-gray-400 mt-1">
              Evidence will appear here as you complete the assessment
            </p>
          </div>
        )}

        {/* Actions */}
        {evidences.length > 0 && (
          <div className="pt-4 border-t border-gray-100">
            <Button variant="ghost" className="w-full">
              View All Evidence
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
