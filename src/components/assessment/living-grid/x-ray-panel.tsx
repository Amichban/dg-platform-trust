'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Eye,
  X,
  ChevronDown,
  ChevronRight,
  FileText,
  ArrowRight,
  Link2,
} from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface AURNode {
  id: string
  stepType: string
  input: Record<string, unknown>
  output: Record<string, unknown>
  confidence?: number
  evidenceIds: string[]
  parentStepId?: string
}

interface XRayPanelProps {
  isOpen: boolean
  onClose: () => void
  aurs: AURNode[]
  selectedAurId?: string
  onSelectAur?: (id: string) => void
}

const stepTypeLabels: Record<string, string> = {
  TENANT_CONTEXT_INIT: 'Context Initialization',
  REGULATORY_PROFILE_SET: 'Regulatory Profile',
  RESPONSE_COLLECTED: 'Response Collection',
  EVIDENCE_ATTACHED: 'Evidence Attachment',
  DIMENSION_SCORING: 'Dimension Scoring',
  GAP_ANALYSIS: 'Gap Analysis',
  CAPABILITY_MAPPING: 'Capability Mapping',
  PANELIST_AGGREGATION: 'Panelist Aggregation',
  CAPABILITY_THRESHOLD_EVAL: 'Capability Evaluation',
}

function AURNodeView({
  aur,
  isSelected,
  onClick,
  depth = 0,
}: {
  aur: AURNode
  isSelected: boolean
  onClick: () => void
  depth?: number
}) {
  const [isExpanded, setIsExpanded] = React.useState(isSelected)

  return (
    <div
      className={cn(
        'border transition-colors',
        isSelected
          ? 'border-accent bg-accent/5'
          : 'border-gray-200 hover:border-gray-300'
      )}
      style={{ marginLeft: depth * 16 }}
    >
      <button
        onClick={onClick}
        className="w-full p-3 text-left"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsExpanded(!isExpanded)
              }}
              className="p-0.5 hover:bg-gray-100"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
            <Badge variant={isSelected ? 'active' : 'default'}>
              {stepTypeLabels[aur.stepType] || aur.stepType}
            </Badge>
          </div>
          {aur.confidence !== undefined && (
            <span className="text-[9px] text-gray-400">
              {Math.round(aur.confidence * 100)}% conf
            </span>
          )}
        </div>

        {isExpanded && (
          <div className="mt-3 space-y-3">
            {/* Input */}
            <div>
              <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1">
                Input
              </p>
              <pre className="text-[10px] text-gray-600 bg-gray-50 p-2 overflow-x-auto">
                {JSON.stringify(aur.input, null, 2)}
              </pre>
            </div>

            {/* Output */}
            <div>
              <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1">
                Output
              </p>
              <pre className="text-[10px] text-gray-600 bg-gray-50 p-2 overflow-x-auto">
                {JSON.stringify(aur.output, null, 2)}
              </pre>
            </div>

            {/* Evidence Links */}
            {aur.evidenceIds.length > 0 && (
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1">
                  Evidence ({aur.evidenceIds.length})
                </p>
                <div className="flex flex-wrap gap-1">
                  {aur.evidenceIds.map((id) => (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-gray-100 text-[9px] text-gray-600"
                    >
                      <Link2 className="w-2 h-2" />
                      {id.slice(0, 8)}...
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Parent Link */}
            {aur.parentStepId && (
              <div className="flex items-center gap-1 text-[9px] text-gray-400">
                <ArrowRight className="w-3 h-3" />
                Parent: {aur.parentStepId.slice(0, 8)}...
              </div>
            )}
          </div>
        )}
      </button>
    </div>
  )
}

export function XRayPanel({
  isOpen,
  onClose,
  aurs,
  selectedAurId,
  onSelectAur,
}: XRayPanelProps) {
  if (!isOpen) return null

  // Build parent-child relationships
  const aursByParent = aurs.reduce(
    (acc, aur) => {
      const parentId = aur.parentStepId || 'root'
      if (!acc[parentId]) {
        acc[parentId] = []
      }
      acc[parentId].push(aur)
      return acc
    },
    {} as Record<string, AURNode[]>
  )

  const renderAurs = (parentId: string = 'root', depth: number = 0) => {
    const children = aursByParent[parentId] || []
    return children.map((aur) => (
      <React.Fragment key={aur.id}>
        <AURNodeView
          aur={aur}
          isSelected={aur.id === selectedAurId}
          onClick={() => onSelectAur?.(aur.id)}
          depth={depth}
        />
        {renderAurs(aur.id, depth + 1)}
      </React.Fragment>
    ))
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative ml-auto w-full max-w-2xl bg-white shadow-xl">
        <Card className="h-full border-0">
          <CardHeader className="flex flex-row items-center justify-between border-b sticky top-0 bg-white z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black flex items-center justify-center">
                <Eye className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-gray-900 font-normal">
                  X-Ray Mode
                </CardTitle>
                <p className="text-[9px] text-gray-400 mt-0.5">
                  Forensic view of reasoning trace
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>

          <CardContent className="p-4 overflow-auto max-h-[calc(100vh-80px)]">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-3 bg-gray-50">
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  Total AURs
                </p>
                <p className="text-xl font-light text-gray-900">{aurs.length}</p>
              </div>
              <div className="p-3 bg-gray-50">
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  Evidence Links
                </p>
                <p className="text-xl font-light text-gray-900">
                  {aurs.reduce((sum, a) => sum + a.evidenceIds.length, 0)}
                </p>
              </div>
              <div className="p-3 bg-gray-50">
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  Avg Confidence
                </p>
                <p className="text-xl font-light text-gray-900">
                  {Math.round(
                    (aurs.reduce((sum, a) => sum + (a.confidence ?? 0), 0) /
                      aurs.length) *
                      100
                  )}
                  %
                </p>
              </div>
            </div>

            {/* AUR Tree */}
            <div className="space-y-2">
              <p className="text-[10px] font-light text-gray-500 uppercase tracking-widest mb-3">
                Reasoning Graph
              </p>
              {renderAurs()}
            </div>

            {aurs.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No trace data available</p>
                <p className="text-[9px] text-gray-400 mt-1">
                  AURs will appear here as the assessment progresses
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
